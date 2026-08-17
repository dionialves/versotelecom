# Agentes locais — PO + Designer + Arquiteto + Codificador + Revisor (opencode)

> **Project-agnostic.** Esta pasta `.opencode/` é template portável entre projetos.
> Convenções de stack, comandos de teste, restrições de compliance e áreas
> off-limits **devem** estar no `AGENTS.md` (raiz do repo) — os agentes consultam
> ele em runtime e não embutem nada project-specific.

> **⚠️ Boilerplate obrigatório no `AGENTS.md` raiz.** Sem a seção "Subagent Routing
> (opencode)", a sessão principal tenta fazer o trabalho dos subagents diretamente
> e o pipeline quebra. Ao portar `.opencode/` para outro repo, copie essa seção.

Fluxo de desenvolvimento assistido por LLM rodando 100% local via **opencode**
(`https://opencode.ai`) + **LM Studio**. O LLM decide *o quê* fazer e *se aprova*;
o *como* do Git é mecânico, em shell scripts determinísticos em `.opencode/scripts/`.

## Modelo de trabalho

**`1 demanda = 1 Issue-resumo = N specs de subtask = 1 worktree = 1 branch = 1 PR`.**

Uma User Story grande **não** vira N PRs. Vira **N subtasks dentro de uma única
worktree**, revisadas uma a uma; cada subtask aprovada é 1 commit squashed local
(sem push). Push da branch + abertura do PR único acontecem **só no fim**, quando
todas as subtasks foram aprovadas.

> **Sem scout, sem brief.** O **arquiteto** investiga o repositório ele mesmo na
> fase 1 (lê as fontes da verdade — `doc/Requisitos/UserStory.md §<CODE>` +
> `doc/UX/<code>-spec.md`), mede o tamanho e decide o corte em subtasks numa única
> passada. A entrega continua sendo 1 worktree = 1 PR.

```
humano descreve necessidade crua
   │
   ▼
[PO] entrevista iterativa → .opencode/requirements/<code>-story.md
   │    (elicita contexto, atores, fluxos, regras, dados, criterios)
   │
   ▼
[arquiteto F1] lê requirement + investiga repo → mede tamanho
   │           → 1 Issue-resumo (visão geral + lista de subtasks a/b/c)
   │           (PARA e devolve se a demanda contradiz a UX spec / decisão registrada)
   │
   ├─────────────────────────────────────────────────────────────┐
   │                                                             │
   ▼                                                             ▼
[arquiteto F2] escreve specs                                     [designer]
   │    em .opencode/tasks/<CODE>-<letra>.md                     │
   │                                                             │
   ▼                                                             ▼
[codificador]  start_us <CODE> → 1 worktree                       │
   │    implementa subtask a subtask                             │
   │    finish_task <CODE>-<letra> (verde + SUMMARY)             │
   ▼                                                             │
[revisor]      load_review <CODE>-<letra> → audita 4 camadas      │
   │    ├─ approve → 1 commit LOCAL (sem push)                   │
   │    └─ reject  → REVIEW (volta ao codificador)               │
   ▼                                                             │
[revisor]      open_pr <CODE> (TODAS aprovadas) → push + PR DRAFT │
   ▼                                                             │
humano revisa PR → ready → merge → Closes #N                     │
                                                                 │
   Designer (3 fases, gates de aprovacao):                                │
   1. .opencode/ux/rascunho/<code>/            P&B, tamanho/posicao reais │
   2. .opencode/ux/<code>-spec.md              elementos, dinamismo, cores│
   3. .opencode/ux/prototipo/<code>/           hi-fi HTML+CSS+JS /tela    │
   Spec .md = fonte da verdade. Prototipo = validacao PO, nao producao.  │
                                                                 │
   O Designer roda antes do Arquiteto em demandas de UI.          │
   Fase 1 gera TODAS as paginas. Fase 3 e uma tela por invocacao. │
                                                                 │
```

> **Arquiteto investiga e sintetiza.** Como ele agora lê o repositório, roda no
> modelo de janela grande (n_ctx ≥ 262144) — o mesmo do Codificador e do Revisor,
> então a troca entre as três personas é zero-cost (sem swap de modelo).
> As fases são opcionais: o humano pode criar a Issue e os specs à mão e pular
> direto para o Codificador.

## Como o opencode lida com agentes

Os papéis são **subagents** (`mode: subagent`) em `.opencode/agent/*.md`. A sessão
principal **delega** nomeando o agente na mensagem:

```
opencode
> Use o codificador para implementar US-042
```

Cada subagent carrega o system prompt do seu `.md` e o modelo pinado no frontmatter
(`model: lmstudio/<modelo>`, etc.).

## Estrutura

```
.opencode/
├── README.md                   # este arquivo
├── .gitignore                  # ignora worktrees/, tmp/, node_modules
├── agent/
│   ├── po.md                   # subagent Product Owner  — elicia requisitos
│   ├── designer.md             # subagent Designer UX — rascunho P&B → spec → prototipo/tela
│   ├── arquiteto.md            # subagent Arquiteto       — investiga + 2 fases
│   ├── codificador.md          # subagent Codificador
│   └── revisor.md              # subagent Revisor
├── scripts/                    # scripts determinísticos (self-contained)
│   ├── _common.sh              #  helpers: paths, resolve issue, tip ref, slug
│   ├── _project.sh             #  auto-detecção do comando de teste
│   ├── validate_tasks.sh       #  [Arquiteto]  lint dos specs de subtask
│   ├── create_issue.sh         #  [Arquiteto F1] body (com bloco META) → 1 Issue-resumo
│   ├── start_us.sh             #  [Codificador] demanda → 1 worktree + branch + tip ref
│   ├── finish_task.sh          #  [Codificador] test runner + SUMMARY por subtask
│   ├── load_review.sh          #  [Revisor]    dossiê read-only por subtask
│   ├── approve.sh              #  [Revisor]    squash LOCAL da subtask (sem push)
│   ├── reject.sh               #  [Revisor]    REVIEW, preserva worktree
│   └── open_pr.sh              #  [Revisor]    push + 1 PR DRAFT (fim da demanda)
├── requirements/               # specs de requisitos (gerados pelo PO)
├── tasks/                      # specs de subtask (ver tasks/README.md)
├── tmp/                        # bodies/SUMMARY/REVIEW efêmeros (gitignored)
├── ux/                         # artefatos do Designer (3 fases)
│   ├── rascunho/<code>/        # FASE 1 — P&B, tamanho e posicao reais
│   ├── <code>-spec.md          # FASE 2 — elementos, dinamismo, cores
│   └── prototipo/<code>/       # FASE 3 — hi-fi HTML+CSS+JS (uma tela/vez)
└── worktrees/                  # 1 por demanda, nomeada pelo <CODE> (gitignored)
```

## Setup

### 1. Instalar opencode
```bash
brew install sst/tap/opencode      # ou: npm i -g opencode-ai
opencode --version
```

### 2. Subir o LM Studio Server
- Aba **Developer** → **Start Server** (porta `1234`).
- **JIT loading ON** e **"Keep models loaded" OFF** (ou máx. 1): só cabe **um**
  modelo grande por vez na RAM; o JIT troca automaticamente quando o opencode pede
  um `id` diferente do carregado.
- **`n_ctx` do modelo carregado deve casar com o `limit.context` do `opencode.json`.**
  Se o servidor subir com `n_ctx` menor que o cliente declara, ele estoura o budget
  e dropa a conexão no meio da geração.
  - Modelo grande → **n_ctx ≥ 262144** (Arquiteto + Codificador + Revisor — todas as personas).

Validar: `curl -s http://localhost:1234/v1/models | jq '.data[].id'`

### 3. Provider configurado em `opencode.json` (raiz)
Declara o provider `lmstudio` (via plugin `opencode-lmstudio`) apontando para
`http://127.0.0.1:1234/v1` e os dois modelos. Sem wrapper de timeout: o opencode é
baseado em Bun, não sofre do `bodyTimeout` hardcoded do undici/Node.

### 4. Ferramentas auxiliares
```bash
brew install gh && gh auth login
```

### 5. Verificar scripts
```bash
ls -l .opencode/scripts
bash .opencode/scripts/start_us.sh      # sem args = mostra "uso: start_us <US_CODE>"
```

## Uso

> Nomeie o agente explicitamente na primeira mensagem. Frases ambíguas como
> "planeje a US-042" podem rotear para o agente errado. Use as frases canônicas.

```bash
cd <raiz-do-repo>
opencode

# Elicitar requisitos (antes do Arquiteto)
> Use o PO para especificar US-042

# Designer — 3 fases (rascunho P&B → spec → prototipo hi-fi por tela)
> Use o designer para criar os rascunhos de US-042
> Use o designer para criar a spec tecnica de US-042
> Use o designer para criar o prototipo da tela home de US-042

# Fase 1 — investigacao + Issue-resumo (opcional)
> Use o arquiteto para gerar a Issue de US-042

# Fase 2 — specs de subtask
> Use o arquiteto para detalhar as subtasks de US-042

# Implementacao (1 worktree, subtask a subtask)
> Use o codificador para implementar US-042

# Revisao por subtask (repita a/b/c…)
> Use o revisor para auditar a subtask US-042-a

# Fechamento (so com TODAS aprovadas)
> Use o revisor para abrir o PR de US-042
```

### Após PR criado
1. Humano abre o PR, confere o diff, converte para **Ready for review**, mergeia.
2. Issue fecha via `Closes #<N>`.
3. Atualizar docs off-limits aos agentes (changelog, release notes — ver `AGENTS.md`).
4. Limpar: `git worktree remove .opencode/worktrees/<CODE>` e, opcional, `git branch -D <branch>`.

## Notas

- **PR sempre draft** — rede contra o Revisor local aprovar algo verde mas errado.
- **Sessões serializadas (1 modelo por vez).** Feche a persona anterior antes da
  próxima. Arquiteto/Codificador/Revisor compartilham o mesmo modelo, então a
  troca entre as três personas é zero-cost (sem swap de modelo).
- **Tip ref por demanda** (`refs/opencode/<code>/tip`): base do squash de cada
  subtask. Inicializado por `start_us` em `origin/main`; avança a cada `approve`.
- **SUMMARY e REVIEW vivem em `.opencode/tmp/`** (fora da worktree) para não sujar
  o squash. `reject` preserva a worktree; o Codificador retoma de onde parou.
- **QA** está no test runner obrigatório de `finish_task`/`load_review`/`approve`
  (verde é trava). Não há subagent QA dedicado.

## Troubleshooting

| Sintoma | Causa provável | Correção |
|---|---|---|
| opencode não acha o modelo | provider/modelo não declarado | conferir `opencode.json` (raiz) e `curl .../v1/models` |
| Subagent não aparece | frontmatter inválido | conferir YAML; `description`/`mode: subagent` obrigatórios |
| Modelo do subagent não muda | `model:` ausente/typo | usar `lmstudio/<id>` (ex.: `lmstudio/<nome-do-modelo>`) |
| Subagent desconecta no meio | `n_ctx` carregado < `limit.context` do `opencode.json` | ajustar `n_ctx` no LM Studio para casar |
| 1ª resposta após trocar de agente trava | LM Studio carregando outro modelo (30–90s) | esperar; não ligar "Keep models loaded" (sem RAM p/ 2) |
| `start_us` não acha a Issue | Issue-resumo não criada ou título fora de `<CODE>: ...` | rodar arquiteto fase 1 antes |
| `open_pr` recusa | subtask sem commit aprovado | rodar `approve` das faltantes antes |
