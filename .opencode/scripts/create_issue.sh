#!/usr/bin/env bash
# create_issue.sh <US_CODE>
#
# Cria UMA GitHub Issue por demanda (US/FIX/REF/CHORE), contendo o RESUMO de tudo
# que será feito (visão geral + lista de subtasks). Não cria sub-issues — as
# subtasks são detalhadas em arquivos locais .opencode/tasks/<CODE>-<letra>.md
# (arquiteto fase 2) e implementadas numa única worktree/branch/PR.
#
# Uso:
#   bash .opencode/scripts/create_issue.sh <US_CODE>
#   ex.: bash .opencode/scripts/create_issue.sh US-042
#
# Pré-requisito único:
#   .opencode/tmp/<CODE>-body.md — escrito pelo arquiteto (fase 1) via Write tool.
#   Os metadados (título, label gh, prioridade) vêm de um bloco no TOPO do body:
#
#       <!-- META
#       title: <título curto, sem o código>
#       label: <user-story | bug-fix | refactor | chore>
#       priority: <alta | media | baixa>
#       -->
#       ### <CODE> · <título>
#       ...corpo markdown da Issue...
#
#   O bloco META é lido e REMOVIDO antes de postar (não aparece na Issue).
#
# Saída (stdout, 1 linha):
#   CREATED #<N> <URL>
#
# Exit codes:
#   0 sucesso | 64 uso | 65 body ausente | 66 Issue OPEN já existe
#   67 bloco META malformado/ausente | 70 gh issue create falhou

set -euo pipefail

# shellcheck disable=SC1091
source "$(dirname "$0")/_common.sh"

CODE="${1:-}"
if [[ -z "$CODE" ]]; then
  cat >&2 <<EOF
uso: $0 <US_CODE>
ex.:  $0 US-042
      $0 FIX-017

Pré-requisito no disco:
  - .opencode/tmp/<CODE>-body.md  (escrito pelo arquiteto fase 1 via Write tool,
    com bloco <!-- META title/label/priority --> no topo)
EOF
  exit 64
fi
CODE="$(oc_us_code "$CODE")"

BODY="$OC_TMP/$CODE-body.md"

# === Idempotência ANTES de exigir/parsear body ===
EXISTING_OPEN="$(oc_resolve_issue "$CODE" || true)"
if [[ -n "$EXISTING_OPEN" ]]; then
  EXISTING_URL="$(gh issue view "$EXISTING_OPEN" --json url --jq .url 2>/dev/null || echo '<unknown>')"
  cat >&2 <<EOF
ABORTADO: Issue #$EXISTING_OPEN (OPEN) já existe para $CODE
URL: $EXISTING_URL

Se quiser recriar, feche/apague a Issue existente no GitHub primeiro e re-invoque.
Se for retry de uma criação que pareceu falhar mas sucedeu, apenas use esta Issue (#$EXISTING_OPEN).
EOF
  rm -f "$BODY"
  exit 66
fi

EXISTING_CLOSED="$(
  gh issue list --state closed --search "$CODE in:title" --json number,title \
    --jq ".[] | select(.title | test(\"^${CODE}[: ]\")) | .number" | tr '\n' ' '
)"
if [[ -n "${EXISTING_CLOSED// }" ]]; then
  echo "AVISO: Issues fechadas existem para $CODE: #${EXISTING_CLOSED// /, #} — criando nova mesmo assim." >&2
fi

if [[ ! -f "$BODY" ]]; then
  cat >&2 <<EOF
ERRO: body não encontrado em $BODY
O arquiteto (fase 1) precisa escrever o body via Write tool antes de invocar este script:
  Write tool:
    file_path: .opencode/tmp/$CODE-body.md
    content: |
      <!-- META
      title: <título curto, sem o código>
      label: <user-story | bug-fix | refactor | chore>
      priority: <alta | media | baixa>
      -->
      <resumo da demanda: visão geral + lista de subtasks (a, b, c...)>
EOF
  exit 65
fi

# === Metadados: bloco <!-- META ... --> no topo do body ===
META="$(awk '/^<!-- META[[:space:]]*$/{f=1;next} /^-->[[:space:]]*$/{f=0} f' "$BODY")"
if [[ -z "$META" ]]; then
  echo "ERRO: $BODY não tem bloco de metadados. Esperado, no TOPO do arquivo:" >&2
  echo "      <!-- META" >&2
  echo "      title: <título curto>" >&2
  echo "      label: <user-story|bug-fix|refactor|chore>" >&2
  echo "      priority: <alta|media|baixa>" >&2
  echo "      -->" >&2
  exit 67
fi

meta_get() { echo "$META" | grep -m1 -iE "^[[:space:]]*$1[[:space:]]*:" | sed -E "s/^[[:space:]]*[^:]+:[[:space:]]*//"; }

TITLE_SUFFIX="$(meta_get title)"
if [[ -z "$TITLE_SUFFIX" ]]; then
  echo "ERRO: bloco META sem 'title:' válido." >&2
  exit 67
fi
TITLE="${CODE}: ${TITLE_SUFFIX}"

LABEL_GH="$(meta_get label | tr -d '`' | awk '{print $1}')"
case "$LABEL_GH" in
  user-story|bug-fix|refactor|chore) ;;
  *)
    echo "ERRO: Label gh inválido no bloco META: '$LABEL_GH'" >&2
    echo "       Esperado: user-story | bug-fix | refactor | chore" >&2
    exit 67 ;;
esac

PRIORITY_RAW="$(meta_get priority | awk '{print $1}' | tr -d '[]' | tr '[:upper:]' '[:lower:]')"
PRIORITY="${PRIORITY_RAW//média/media}"
case "$PRIORITY" in
  alta|media|baixa) ;;
  *) echo "AVISO: prioridade '$PRIORITY_RAW' inválida no body — usando 'media' como default" >&2; PRIORITY="media" ;;
esac

# === Corpo postado: tudo APÓS o fechamento '-->' do bloco META ===
POSTED="$OC_TMP/$CODE-body.posted.md"
awk 'p{print} /^-->[[:space:]]*$/{p=1}' "$BODY" > "$POSTED"
if [[ ! -s "$POSTED" ]]; then
  echo "ERRO: corpo vazio após o bloco META em $BODY" >&2
  rm -f "$POSTED"
  exit 67
fi

# === Resolve label de prioridade contra labels reais do repo ===
PRIORITY_LABEL=""
ALL_LABELS="$(gh label list --limit 200 --json name --jq '.[].name' 2>/dev/null || echo '')"
if echo "$ALL_LABELS" | grep -qx "$PRIORITY"; then
  PRIORITY_LABEL="$PRIORITY"
elif [[ "$PRIORITY" == "media" ]] && echo "$ALL_LABELS" | grep -qx "média"; then
  PRIORITY_LABEL="média"
fi

LABEL_ARGS=("--label" "$LABEL_GH")
if [[ -n "$PRIORITY_LABEL" ]]; then
  LABEL_ARGS+=("--label" "$PRIORITY_LABEL")
  PRIORITY_DISPLAY="$PRIORITY_LABEL"
else
  PRIORITY_DISPLAY="(label '$PRIORITY' não existe no repo — omitido)"
fi

BODY_CHARS="$(wc -c < "$POSTED" | tr -d ' ')"
BODY_LINES="$(wc -l < "$POSTED" | tr -d ' ')"
cat >&2 <<EOF
Criando Issue (resumo da demanda) para $CODE:
  Título:    $TITLE
  Labels:    $LABEL_GH, $PRIORITY_DISPLAY
  Body:      $POSTED ($BODY_CHARS chars, $BODY_LINES linhas)
EOF

if ! URL="$(gh issue create --title "$TITLE" "${LABEL_ARGS[@]}" --body-file "$POSTED")"; then
  echo "ERRO: gh issue create falhou. Body file preservado em $BODY para inspeção." >&2
  rm -f "$POSTED"
  exit 70
fi

NUMBER="$(echo "$URL" | grep -oE '[0-9]+$' || true)"
if [[ -z "$NUMBER" ]]; then
  echo "ERRO: gh issue create retornou URL não-parseável: '$URL'" >&2
  echo "Body file preservado em $BODY para inspeção." >&2
  rm -f "$POSTED"
  exit 70
fi

rm -f "$BODY" "$POSTED"
echo "CREATED #$NUMBER $URL"
