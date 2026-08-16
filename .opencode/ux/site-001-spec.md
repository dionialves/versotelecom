# SITE-001 · Verso Telecom — Website Institucional · Spec de UX

> **Versão 1** — baseada na story (`.opencode/requirements/SITE-001-story.md`) e nos
> rascunhos aprovados (`.opencode/ux/rascunho/site-001/`).
> Contrato de UX: conteúdo, componentes, estados, interações e cores.
> Não é contrato de engenharia (sem stack, sem árvore `src/`, sem Schema.org, sem budgets).

## 1. Contexto e Problema

A Verso Telecom substitui o site atual (WordPress, foco residencial) por um novo
site institucional que reflita o reposicionamento da empresa: **conectividade
corporativa de alta disponibilidade**, atuação nacional e clientes de grande
porte (Klabin, ArcelorMittal, Banco do Brasil). O público B2C (planos
residenciais) permanece como linha secundária, com página dedicada.

### Valor de negócio
Reposicionar a marca no B2B e gerar leads corporativos via WhatsApp,
transmitindo tecnologia, confiança e escala nacional.

## 2. Estratégia de UX

### Objetivos
1. **Converter B2B em conversa** — todo caminho da home termina em WhatsApp com mensagem pré-preenchida.
2. **Provar confiança** — logos de clientes, depoimentos, case Klabin e 22 anos de experiência.
3. **Expor o portfólio completo** — 9 soluções B2B + Verso Link 360 em destaque + 3 planos B2C.
4. **Separar assinante de visitante** — Central do Assinante sempre visível, visualmente distinta do menu.

### Princípios de design
- **B2B first** — a home abre com conectividade corporativa; o B2C aparece apenas no final da página (regra 1 da story).
- **Um CTA por seção** — cada seção tem uma única ação primária (WhatsApp ou navegação).
- **Prova sobre promessa** — todo claim institucional vem acompanhado de evidência (logo, depoimento, número).
- **Contato sem fricção** — sem formulário; número único e WhatsApp em todas as páginas.

### Regra de ouro
Toda seção deve responder, em 5 segundos, à pergunta: "por que uma empresa pode confiar a rede à Verso?"

## 3. Arquitetura de informação

### Mapa do site

6 páginas + 404. Navegação plana: todas as páginas acessíveis em 1 clique pelo header.

- **Home** `/` — vitrine B2B + resumo B2C
- **Para Você** `/para-voce` — planos residenciais + telefonia fixa
- **Para Sua Empresa** `/para-sua-empresa` — portfólio B2B completo + case Klabin
- **Sobre** `/sobre` — história, missão/visão/valores, fundadores
- **Contato** `/contato` — canais de contato + redes sociais
- **404** — fallback de rotas inexistentes

### URLs

| Página | URL | Rascunho | Público-alvo | Prioridade |
|--------|-----|----------|--------------|------------|
| Home | `/` | rascunho/site-001/home.html | B2B (primário) + B2C | alta |
| Para Você | `/para-voce` | rascunho/site-001/para-voce.html | B2C | média |
| Para Sua Empresa | `/para-sua-empresa` | rascunho/site-001/para-sua-empresa.html | B2B | alta |
| Sobre | `/sobre` | rascunho/site-001/sobre.html | todos | média |
| Contato | `/contato` | rascunho/site-001/contato.html | todos | alta |
| 404 | (fallback) | rascunho/site-001/404.html | todos | baixa |

### Áreas externas (links de saída — `target="_blank"` + `rel="noopener"`)

| Área | URL | Onde aparece |
|------|-----|--------------|
| WhatsApp | `https://wa.me/554933400085?text=<mensagem>` | header, heroes, CTAs de seção, página Contato |
| Central do Assinante | `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/` | header (estilo distinto) e footer (2 links: "Central do Assinante" e "2ª Via do Boleto") |
| Facebook | `https://facebook.com/versonet` | página Contato, footer |
| Instagram | `https://instagram.com/versointernet` | página Contato, footer |

## 4. Especificação de experiência por página

Layout espacial (ordem, largura, altura) segue os rascunhos aprovados. Esta seção
descreve **conteúdo, componentes e dinamismo** — o que o P&B não mostra.

### 4.0 Chrome global (presente nas 6 páginas + 404)

#### Header
**Fundo:** branco `#FFFFFF`, sticky (top: 0), altura 64px; ganha `shadow-sm` ao rolar.
**Conteúdo (esq → dir):** logo · nav · Central do Assinante · CTA WhatsApp.

- **Logo:** `doc/verso-net-light.svg`, altura 40px, largura automática (~126px,
  proporção do viewBox), link para `/`. O retângulo branco embutido no SVG coincide
  com o fundo do header (sem "moldura").
- **Nav:** Home, Para Você, Para Sua Empresa, Sobre, Contato — Inter 500, 0.875rem,
  cor `#3D4A63`; gap 20px. Hover: cor `#0644A8` + sublinhado 2px. Item ativo:
  cor `#0644A8`, peso 600, sem sublinhado.
- **Central do Assinante:** pill outline — borda 1px `#0644A8`, texto `#0644A8`
  (Inter 600, 0.8125rem), padding 8px 16px, radius 6px, separada da nav por 16px.
  Hover: fundo `#F4F6FB`. Link externo em nova aba (HU-5: visualmente distinta do menu).
- **CTA WhatsApp:** botão primary, glifo do WhatsApp + texto "Fale conosco" (receita §5).

**Mobile (≤ 768px):** logo + botão hambúrguer 44×44px (3 linhas de 2px, cor `#12203A`,
`aria-label="Abrir menu"`, `aria-expanded`); nav, pill e CTA somem do header.

**Dinamismo do menu mobile:**
- Clique no hambúrguer abre painel abaixo do header (fundo branco, `shadow-lg`,
  transição `max-height` 240ms ease-out) contendo: 5 itens de nav (Inter 500 1.125rem,
  padding 16px 24px, separados por 1px `#DDE3EE`), Central do Assinante (pill, largura 100%)
  e CTA WhatsApp (primary, largura 100%).
- Fecha por: clique em qualquer link do painel, tecla `Escape`, clique fora do painel.
- Hambúrguer vira "X" (2 linhas rotacionadas) quando aberto; `aria-expanded` atualiza.
- Teclado: com o menu aberto, `Tab` percorre os itens; `Escape` fecha e devolve o
  foco ao hambúrguer.
#### Footer
**Fundo:** navy `#04193F`, padding 48px 0 24px.
**Linha de marca (global, todas as páginas):** faixa de 4px no topo do footer em
`linear-gradient(90deg, #0644A8 0%, #08B3EC 100%)` (horizontal, esquerda→direita).
Quando a seção anterior é navy (home, para-sua-empresa, sobre), a linha separa as
duas áreas que compartilham cor; em páginas que terminam em fundo claro, funciona
como acento de marca (decisão 10).
**Grade (desktop):** 4 colunas `2fr 1fr 1fr 1.5fr`, gap 40px; mobile: 1 coluna, gap 24px.

- **Col 1 — Marca:** logo `doc/verso-net-dark.svg` altura 40px (o retângulo navy
  embutido no SVG coincide com o fundo do footer) + slogan "Internet 100% do tempo:
  estabilidade que seu negócio merece." (0.875rem, `#C5CFE5`, max-width 260px).
- **Col 2 — Navegação:** Home, Para Você, Para Sua Empresa, Sobre, Contato.
- **Col 3 — Assinante:** Central do Assinante, 2ª Via do Boleto (mesma URL externa).
- **Col 4 — Contato:** (49) 3340-0085 (`tel:+554933400085`), comercial@verso.net.br
  (`mailto:`), contato@versonet.com.br (`mailto:`), Facebook, Instagram.

**Títulos de coluna:** Inter 600, 0.875rem, `#FFFFFF`, uppercase, letter-spacing 0.05em, margin-bottom 16px.
**Links:** 0.875rem, `#C5CFE5`, margin-bottom 8px; hover: `#FFFFFF` + sublinhado.
**Barra inferior:** borda superior 1px `rgba(255,255,255,0.12)`, margin-top 32px,
padding-top 24px, flex space-between, 0.75rem `#8A97B5` — esquerda:
"© 2026 Verso Telecom — CNPJ [PENDENTE]"; direita: link "Política de Privacidade"
(abre o modal LGPD, §5).

#### Banner de cookies (todas as páginas, inclusive 404)
**Posição:** fixed em baixo da viewport, largura 100%, z-index 100, fundo `#04193F`,
padding 16px 24px, texto 0.875rem `#FFFFFF`.
**Conteúdo (texto literal da story):** "Utilizamos cookies para melhorar sua
experiência e para analítica. Ao continuar navegando, você concorda com nossa
política de privacidade." + botão "Aceitar" (primary, altura 36px, padding 0 16px)
+ link "Política de Privacidade" (cor `#08B3EC`, sublinhado — abre o modal LGPD).

**Dinamismo:**
- Exibido apenas quando `localStorage["verso.cookieConsent"]` não existe.
- "Aceitar": grava `"accepted"` no `localStorage`, oculta o banner (sem animação)
  e injeta o script do GA4 **naquele momento** — o GA4 nunca carrega antes do aceite.
- Mobile (≤ 768px): layout em coluna; "Aceitar" em largura 100%.
- O banner não cobre conteúdo crítico: adiciona `padding-bottom` de 80px ao body enquanto visível.

#### Modal LGPD (Política de Privacidade)
**Disparadores:** link do banner de cookies + link do footer (todas as páginas).
**Overlay:** `rgba(4, 25, 63, 0.72)` cobrindo a viewport; body com `overflow: hidden`.
**Painel:** branco, max-width 560px, radius 16px, padding 32px, max-height 85vh,
`overflow-y: auto`, `shadow-lg`, `role="dialog"`, `aria-modal="true"`,
`aria-labelledby` apontando para o título.

**Anatomia (top → baixo):**
1. Botão fechar "X" — canto superior direito, área de toque 44×44px, cor `#6B7690`,
   hover `#12203A`.
2. H2 "Política de Privacidade" (1.25rem, `#12203A`, margin-bottom 16px).
3. Três parágrafos (0.9375rem, `#3D4A63`, line-height 1.6, gap 12px):
   - **Coleta:** cookies e analytics (Google Analytics 4) coletam dados de navegação —
     páginas visitadas, tipo de dispositivo e origem.
   - **Finalidade:** melhorar a experiência e medir o uso do site.
   - **Direitos (LGPD):** acesso, correção, exclusão e revogação do consentimento por
     e-mail em `contato@versonet.com.br`.

**Dinamismo:** ao abrir, foco vai para o "X"; fecha por "X", tecla `Escape` ou clique
no overlay; ao fechar, o foco retorna ao elemento que abriu o modal; `Tab` cicla
dentro do painel (focus trap).
**Conteúdo:** texto editável no arquivo de configuração (campo `lgpd_text`) —
[PENDENTE: texto final revisado por jurídico].
### Página: Home (`/`)
**Público:** B2B (primário) + B2C
**Objetivo da página:** converter o visitante corporativo em conversa no WhatsApp e apresentar o portfólio completo.
**Rascunho:** `.opencode/ux/rascunho/site-001/home.html`

#### Seções (ordem do rascunho aprovado — fonte de verdade)
1. **Hero B2B** — hero com imagem (receita §5)
   - Conteúdo: H1 "Conectividade corporativa de alta disponibilidade" + sub "Internet
     100% do tempo: soluções de conectividade, redundância e gestão de redes para
     empresas em todo o Brasil." + CTA primary "Solicite uma cotação" (WhatsApp) —
     textos do rascunho aprovado.
   - Fundo navy `#04193F` com radial `rgba(8,179,236,0.12)` no canto superior direito.
   - Imagem: stock gratuito (infraestrutura/central de monitoramento), coluna direita 380px,
     radius 8px, `loading="eager"` (é o LCP), atributos `width`/`height` definidos (CLS 0).
2. **Verso Link 360** — split 45/55 (produto bandeira)
   - Conteúdo: H2 "Verso Link 360" · H3 "Solução 360° para sua empresa" · parágrafo do
     rascunho · CTA "Conhecer Verso Link 360" (link para `/para-sua-empresa`).
   - Imagem: ilustração stock de redundância (dois links).
3. **Diferenciais** — grid 3×2, fundo `#F4F6FB`
   - Conteúdo: H2 "Por que escolher a Verso Telecom" + 6 cards de diferencial:
     Canal único · Análise de viabilidade · Failover automático · Monitoramento ativo 24/7 ·
     Gestão centralizada · Monitoramento proativo — textos do rascunho aprovado.
   - Dinamismo: hover eleva o card (`shadow-md`, borda `#DDE3EE` → `#C9D4EC`).
4. **Prova social** — grid de logos centralizado
   - Conteúdo: H2 "Empresas que confiam em nós" + logos: Klabin (primeira posição),
     Alfa, MAXSUL, ArcelorMittal, Banco do Brasil + [PENDENTE: demais logos, em formato
     para fundo claro].
   - Dinamismo: logos em cor original, `max-height` 40px, `object-fit: contain`;
     opacidade 0.85 → 1 no hover.
5. **Depoimentos** — carrossel infinito, fundo `#F4F6FB`
   - Conteúdo: H2 "O que nossos clientes dizem" + 6 cards de depoimento, com os textos,
     nomes e cargos do rascunho aprovado [PENDENTE: confirmar com a Verso que os
     depoimentos representam declarações reais autorizadas antes da publicação].
   - Dinamismo: loop CSS contínuo (40s), pausa no hover, fallback `prefers-reduced-motion`
     (receita §5).
6. **CTA Final** — banda navy (receita §5)
   - Conteúdo: H2 "Pronto para conectar sua empresa com estabilidade e alta
     disponibilidade?" + parágrafo do rascunho + CTA "Quero conhecer o Verso Link 360"
     (botão-estilo link para `/para-sua-empresa` — ação de navegação, não de contato).

#### Estados especiais
Não se aplicam — página sem operações de dados (sem estados de vazio, erro ou loading).
### Página: Para Você (`/para-voce`)
**Público:** B2C (pessoas físicas)
**Objetivo da página:** apresentar os 3 planos residenciais e a telefonia fixa; converter em WhatsApp.
**Rascunho:** `.opencode/ux/rascunho/site-001/para-voce.html`

#### Seções (mesma ordem do rascunho)
1. **Hero B2C** — hero variação compacta (sem imagem)
   - Conteúdo: H1 "Internet fibra de alta velocidade para sua casa" + sub "Planos a partir
     de 500 MB com instalação gratuita, Wi-Fi incluso e suporte especializado.
     Conectividade estável para toda a família." + CTA "Fale conosco" (WhatsApp) —
     textos do rascunho aprovado.
   - Fundo navy + radial (idêntico ao hero da home); min-height 480px; conteúdo max-width 640px.
2. **Internet para a família** — info split (imagem 45% à esquerda + texto à direita)
   - Conteúdo: H2 "Internet que conecta sua família inteira" + 3 parágrafos do rascunho
     aprovado.
   - Imagem: stock gratuito (família conectada em casa).
3. **Planos** — grid 3, fundo `#F4F6FB`
   - Conteúdo: H2 "Escolha seu plano" + 3 Card de Plano (receita §5):
     - **500 MB** — R$ 119,90/mes — até 1 roteador Wi-Fi incluso
     - **600 MB** — R$ 129,90/mes — até 2 roteadores — variação **featured** (badge "Mais escolhido")
     - **800 MB** — R$ 179,90/mes — até 4 roteadores
   - Benefícios de todos os cards: Instalação Gratuita · Wi-Fi Incluso · Suporte especializado.
   - CTA de cada card: "Assinar Agora" (WhatsApp, mesma mensagem genérica do site).
   - Dinamismo: hover eleva o card; featured tem borda 3px `#0644A8` + badge no topo.
4. **Telefonia Fixa** — info split
   - Conteúdo: H2 "Telefonia Fixa" + 2 parágrafos do rascunho + CTA "Solicite informações"
     (WhatsApp).
   - Imagem: stock gratuito (telefone fixo em ambiente doméstico).

### Página: Sobre (`/sobre`)
**Público:** todos (visitante que quer confiar antes de contratar)
**Objetivo da página:** gerar confiança com a história institucional e os valores.
**Rascunho:** `.opencode/ux/rascunho/site-001/sobre.html`

#### Seções (mesma ordem do rascunho)
1. **Hero institucional** — hero com imagem
   - Conteúdo: H1 "Conectando empresas e pessoas há mais de duas décadas" + sub do
     rascunho. Sem CTA (página de leitura).
   - Imagem: stock gratuito (equipe/central de operações).
2. **Nossa história** — info split invertido (texto à esquerda, imagem à direita com 480px de altura)
   - Conteúdo: H2 "Nossa história" + lead "Experiência que conecta, tecnologia que
     transforma." (1.125rem, peso 500, cor `#0644A8`) + 5 parágrafos do texto
     institucional do rascunho (texto aprovado).
   - A imagem da direita é o **espaço reservado para a foto dos cofundadores** (Andre e
     Renato, juntos) [PENDENTE: foto fornecida pela Verso; usar placeholder circular
     neutro até a entrega].
   - Legenda sob a imagem: "Andre (Comercial) e Renato (Área Técnica) — Cofundadores da
     Verso Telecom" (0.875rem, italic, `#6B7690`).
3. **Missão, Visão e Valores** — grid 3, fundo `#F4F6FB`
   - Conteúdo: 3 MVV cards (receita §5):
     - **Missão:** "Conectar negócios com tecnologia, segurança e alta disponibilidade."
     - **Visão:** "Ser referência em conectividade e tecnologia no Brasil."
     - **Valores:** "Confiança · Compromisso · Agilidade · Inovação · Transparência · Excelência"
4. **CTA Final** — banda navy
   - Conteúdo: H2 "Faça parte da nossa história de conectividade" + parágrafo do
     rascunho + CTA "Fale com um especialista" (WhatsApp).
### Página: Para Sua Empresa (`/para-sua-empresa`)
**Público:** B2B
**Objetivo da página:** portfólio B2B completo; converter em cotação.
**Rascunho:** `.opencode/ux/rascunho/site-001/para-sua-empresa.html`

#### Seções (ordem do rascunho aprovado — fonte de verdade)
1. **Hero B2B** — hero com imagem
   - Conteúdo: H1 "Soluções de conectividade empresarial de alta disponibilidade" +
     sub do rascunho + CTA "Solicite uma cotação" (WhatsApp) — textos do rascunho aprovado.
2. **Verso Link 360 (detalhado)** — split 45/55
   - Conteúdo: H2 "Verso Link 360" + H3 "Conectividade completa para sua empresa" +
     2 parágrafos do rascunho (duplo link dedicado, failover automático, firewall de nova geração).
3. **Benefícios do Verso Link 360** — grid 4, fundo `#F4F6FB`
   - Conteúdo: H2 "Benefícios do Verso Link 360" + 4 cards de benefício (receita §5):
     Disponibilidade de internet · Segurança · Produtividade · Monitoramento Proativo —
     textos do rascunho aprovado.
4. **Portfólio de soluções** — grid 2 colunas; item destaque ocupa as 2 colunas
   - Conteúdo: H2 "Portfólio de soluções" + 9 Card de Solução (variação "imagem":
     imagem 120×120 + título + descrição) — títulos e descrições do rascunho aprovado:
     **Ciber Segurança** (destaque, 2 colunas, imagem 240×180, título 1.5rem) ·
     Fibra Óptica · Wi-Fi Corporativo · Firewall · Link de Internet · Rádio Privado ·
     Monitoramento · Cloud Solutions · Telefonia IP.
   - Dinamismo: **cards estáticos** — a descrição exibida no card é a apresentação
     completa da solução (rascunho aprovado). Sem hover de clique, sem modal, sem
     sub-página de solução.
5. **CTA Final** — banda navy
   - Conteúdo: H2 "Sua empresa merece conectividade de alta disponibilidade" +
     parágrafo do rascunho + CTA "Fale com um especialista" (WhatsApp).

### Página: Contato (`/contato`)
**Público:** todos
**Objetivo da página:** concentrar os canais de contato e facilitar o primeiro passo.
**Rascunho:** `.opencode/ux/rascunho/site-001/contato.html`

#### Seções (mesma ordem do rascunho)
1. **Hero de contato** — hero com imagem
   - Conteúdo: H1 "Fale com nossos especialistas" + sub do rascunho. Sem CTA no hero
     (a ação fica na seção de canais).
2. **Canais de contato** — grade 2 colunas (2fr / 1fr), gap 48px
    - **Coluna esquerda — "Entre em contato":** Contact List (receita §5) com 3 itens
      (rascunho aprovado; o e-mail comercial fica apenas no footer):
      1. **WhatsApp** (variação primary, fundo `#F4F6FB`): valor = link
         `https://wa.me/554933400085?text=<mensagem>` exibido como "(49) 3340-0085".
      2. **Telefone:** link `tel:+554933400085`, valor "(49) 3340-0085".
      3. **Email:** link `mailto:contato@versonet.com.br`, valor "contato@versonet.com.br".
   - **Coluna direita — "Siga nas redes sociais":** painel `#F4F6FB`, radius 8px,
     padding 32px 24px: descrição curta (0.875rem, `#6B7690`) + 2 Social Cards
     (receita §5): Facebook — "Verso Net" / @versonet; Instagram — "Verso Internet" /
     @versointernet.
3. **CTA Trust** — split (imagem 420px à esquerda + texto à direita), fundo `#F4F6FB`
   - Conteúdo: H2 "Você pode contar com a Verso" + parágrafo do rascunho + lista de 3
     pontos (bola 16px `#0644A8`, texto 0.9375rem `#12203A`):
      "Resposta em até 2h úteis no WhatsApp" · "Suporte técnico 24/7 para clientes
      corporativos" · "Atendimento personalizado, do primeiro contato à instalação"
      (copy do rascunho aprovado) + CTA variação lg "Falar no WhatsApp" (WhatsApp).

### Página: 404 (fallback)
**Objetivo da página:** devolver o visitante à Home sem fricção.
**Rascunho:** `.opencode/ux/rascunho/site-001/404.html`

#### Conteúdo (rascunho aprovado — sem logo)
- Seção centralizada, min-height 60vh, fundo branco `#FFFFFF`:
  - "404" (6rem, peso 700, `#C9D4EC`, `aria-hidden` — número decorativo, marca d'água)
  - H2 "Página não encontrada" (1.5rem, `#12203A`) + parágrafo "A página que você está
    procurando não existe ou foi removida. Volte para a página inicial." (1rem,
    `#6B7690`, max-width 480px, centralizado).
  - CTA "Voltar para Home" (botão primary, receita §5) → `/`.
- HTTP status 404. Banner de cookies presente como nas demais páginas.

## 5. Biblioteca de componentes

| Componente | Uso | Estados obrigatórios | Aparece em |
|-----------|-----|---------------------|-----------|
| Header | Navegação global + CTA | default, hover, focus, ativo, menu mobile | todas |
| Footer | Encerramento + links | default, hover, focus | todas |
| Botão | Ação primária/secundária | default, hover, focus-visible, active, disabled | todas |
| Hero | Abertura de página | default (imagem eager) | home, para-voce, para-sua-empresa, sobre, contato |
| Card de Diferencial | Pilares estratégicos | default, hover | home |
| Card de Solução | Itens do portfólio B2B (estático) | default | para-sua-empresa |
| Card de Benefício | Benefícios do VL360 | default | para-sua-empresa |
| Card de Plano | Planos residenciais | default, hover, featured | para-voce |
| Card de Depoimento | Prova social (carrossel) | default, paused (hover) | home |
| Logo de Cliente | Prova social | default, hover | home |
| Split (info/360) | Seção imagem + texto | default | home, para-sua-empresa, para-voce, sobre, contato |
| CTA Final | Banda de conversão | default (botão interno) | home, para-sua-empresa, sobre |
| CTA Trust | Encerramento da Contato | default, hover | contato |
| Contact List | Canais de contato | default, hover (links), focus, primary | contato |
| Social Card | Redes sociais | default, hover, focus | contato |
| MVV Card | Missão/Visão/Valores | default | sobre |
| Banner de Cookies | Consentimento LGPD | visível, aceito (oculto) | todas |
| Modal LGPD | Política de privacidade | aberto, focus trap, fechado | todas |

### Receita por componente

#### Header (global)
- **Anatomia:** barra sticky 64px — logo (40px) · nav 5 links · pill Central do Assinante · CTA WhatsApp · (mobile) hambúrguer 44×44.
- **Tokens:** fundo `#FFFFFF`; nav `#3D4A63` Inter 500 0.875rem; ativo `#0644A8` 600; pill borda 1px `#0644A8`; sombra ao rolar `shadow-sm`.
- **Spacing:** container 1200px; gap nav 20px; pill com margem-esq 16px.
- **Variações:** desktop (tudo inline) / mobile (logo + hambúrguer; painel dropdown).
- **Estados:** default, hover (link `#0644A8` + sublinhado 2px), focus-visible (outline 2px `#0644A8` offset 2px), ativo (página atual), menu aberto (hambúrguer vira X).
- **Dinamismo:** painel mobile abre com `max-height` 240ms ease-out; fecha por link, `Escape` ou clique fora; `aria-expanded` sincronizado; foco gerenciado (§4.0).
- **Quando NÃO usar:** nunca dentro de seções (é o único header do site).
```html
<header class="header">
  <div class="container">
    <a href="/" aria-label="Verso Telecom — Home"><img src="/img/logo-light.svg" height="40" alt=""></a>
    <nav aria-label="Principal">
      <a href="/">Home</a>
      <a href="/para-voce">Para Você</a>
      <a href="/para-sua-empresa" aria-current="page">Para Sua Empresa</a>
      <a href="/sobre">Sobre</a>
      <a href="/contato">Contato</a>
    </nav>
    <a class="header__assinante" href="https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/" target="_blank" rel="noopener">Central do Assinante</a>
    <a class="btn btn--primary header__cta" href="https://wa.me/554933400085?text=Ol%C3%A1...">[glifo] Fale conosco</a>
    <button class="header__hamburger" aria-label="Abrir menu" aria-expanded="false">
    </button>
  </div>
</header>
```

#### Footer (global)
- **Anatomia:** 4 colunas (marca · navegação · assinante · contato) + barra inferior (copyright + CNPJ + Política de Privacidade).
- **Tokens:** fundo `#04193F`; títulos `#FFFFFF` 600 0.875rem uppercase; links `#C5CFE5` 0.875rem; barra inferior `#8A97B5` 0.75rem.
- **Spacing:** padding 48px 0 24px; gap colunas 40px (24px mobile); barra com borda superior `rgba(255,255,255,0.12)`.
- **Variações:** nenhuma (idêntico em todas as páginas).
- **Estados:** default, hover (link `#FFFFFF` + sublinhado), focus-visible (outline 2px `#08B3EC` offset 2px).
- **Dinamismo:** o link "Política de Privacidade" abre o Modal LGPD (§5); links externos em nova aba.
- **Quando NÃO usar:** nunca com fundo claro (a logo dark exige fundo `#04193F`).
#### Botão
- **Anatomia:** glifo opcional (20×20px, gap 8px) + label.
- **Tokens:**
  - **primary:** fundo `#0644A8`, texto `#FFFFFF` Inter 600 0.9375rem; hover `#003A96`;
    active `#002D7A`; radius 6px. (Contraste texto/fundo: 8.7:1 — AA e AAA.)
  - **on-dark (para fundos navy):** fundo `#08B3EC`, texto `#04193F`; hover `#27B8F0`;
    active `#00A5E1`. (Nunca usar primary sobre navy: azul sobre navy dá 2:1, abaixo
    do mínimo de 3:1 para componentes.)
  - **outline:** fundo transparente, borda 1.5px `#0644A8`, texto `#0644A8`; hover:
    fundo `#F4F6FB`.
- **Spacing:** altura 44px (default) / 52px (variação lg); padding horizontal 24px / 32px (lg); largura pelo conteúdo (nunca full-bleed, exceto no menu mobile).
- **Estados:** default, hover, focus-visible (outline 2px `#0644A8` offset 2px em fundo
  claro; outline 2px `#08B3EC` em fundo navy), active, disabled (opacidade 0.5, `cursor: not-allowed`).
- **Dinamismo:** todos os botões de contato são links `wa.me` com `target="_blank"` +
  `rel="noopener"`; transição `background-color` 120ms ease.
- **Quando NÃO usar:** primary sobre fundo navy (usar on-dark); botão para ações que
  não são conversão (ex.: navegação) — navegação usa links, não botões.
```html
<a class="btn btn--primary" href="https://wa.me/554933400085?text=Ol%C3%A1...">
  <svg width="20" height="20" aria-hidden="true">[glifo WhatsApp]</svg>
  Solicite uma cotação
</a>
```

#### Hero
- **Anatomia:** H1 + sub (p) + linha de CTA + (variação padrão) imagem à direita.
- **Tokens:** fundo `#04193F` + `radial-gradient(900px 480px at 85% 15%, rgba(8,179,236,0.12) 0%, rgba(4,25,63,0) 60%)`;
  H1 `#FFFFFF` 700 2.5rem (mobile 1.75rem); sub `#C5CFE5` 1.125rem, max-width 520px;
  min-height 480px; conteúdo max-width 560px; gap coluna 48px; imagem 380×380px radius 8px.
- **Spacing:** seção inteira usa o container 1200px; padding vertical da hero 40px.
- **Variações:** **padrão** (com imagem — home, para-sua-empresa, sobre, contato) e
  **compacta** (sem imagem, conteúdo max-width 640px — para-voce).
- **Estados:** nenhum estado interativo (peça estática); imagem com `loading="eager"`,
  `fetchpriority="high"`, `width`/`height` explícitos e `alt` descritivo.
- **Dinamismo:** nenhum (sem parallax, sem animação de entrada).
- **Quando NÃO usar:** em mais de 1 vez por página.
#### Card de Solução
- **Anatomia:** imagem 120×120px (radius 8px) + título + descrição completa da solução.
- **Tokens:** fundo `#FFFFFF`, borda 1px `#DDE3EE`, radius 8px, padding 24px;
  título `#12203A` Inter 600 1.125rem; descrição `#3D4A63` 0.875rem line-height 1.5.
- **Spacing:** grid 2 colunas gap 32px; min-height 160px.
- **Variações:** **padrão** (imagem 120×120px) e **destaque** (ocupa 2 colunas: imagem
  240×180px, título 1.5rem, descrição 1rem, padding 32px — Ciber Segurança).
- **Estados:** apenas default. O card é **estático** (rascunho aprovado): a descrição
  exibida já é a apresentação completa da solução.
- **Dinamismo:** nenhum — sem hover de clique, sem modal, sem sub-página. Imagem
  `loading="lazy"`, `width`/`height` explícitos.
- **Quando NÃO usar:** com hover/focus (o card não é interativo); com descrição
  truncada (se a descrição crescer, o card cresce — não usar "…").

#### Card de Plano
- **Anatomia:** título ("Internet Fibra", 0.875rem uppercase `#6B7690`) · velocidade
  (2.5rem 700 `#12203A`; featured 3rem) · preço (1.5rem 700 `#0644A8`, formato
  "R$ XXX,XX/mes") · lista de benefícios · CTA.
- **Tokens:** fundo `#FFFFFF`, borda 2px `#DDE3EE`, radius 8px, padding 32px 24px,
  min-height 340px; item de lista 0.875rem `#3D4A63`, padding 8px 0, borda inferior
  1px `#F4F6FB`, marcador = check 16px `#178A50`.
- **Spacing:** grid 3 colunas gap 24px; seção com fundo `#F4F6FB`.
- **Variações:** **default** e **featured** (borda 3px `#0644A8`, min-height 380px,
  padding 40px 24px, badge "Mais escolhido" no topo — fundo `#0644A8`, texto branco
  0.75rem 600, padding 4px 16px, radius 4px, deslocado -14px).
- **Estados:** default, hover (borda `#0644A8`, `shadow-md`), focus-visible no CTA.
- **Dinamismo:** o CTA "Assinar Agora" abre o WhatsApp (mesma mensagem genérica);
  nenhuma seleção/estrito de estado persistido.
- **Quando NÃO usar:** para soluções B2B (usar Card de Solução).
#### Card de Diferencial
- **Anatomia:** ícone circular 40px (chip `#E3ECFB` com glifo `#0644A8`) + título
  1rem 600 `#12203A` + texto 0.875rem `#3D4A63`.
- **Tokens:** fundo `#FFFFFF`, borda 1px `#DDE3EE`, radius 8px, padding 20px 16px,
  min-height 140px, alinhamento central.
- **Spacing:** grid 3×2 gap 24px; seção com fundo `#F4F6FB`.
- **Estados:** default, hover (`shadow-md`, borda `#C9D4EC`).
- **Dinamismo:** nenhum (peça estática de leitura).
- **Quando NÃO usar:** com mais de 1 linha de título (reduzir copy).

#### Card de Benefício
- **Anatomia:** ícone 40px (chip `#E3ECFB` radius 6px) + H3 1rem 600 + texto 0.875rem.
- **Tokens:** fundo `#FFFFFF`, borda 1px `#DDE3EE`, radius 8px, padding 24px 20px,
  min-height 160px, alinhamento à esquerda.
- **Spacing:** grid 4 colunas gap 24px (mobile: 2 colunas); seção com fundo `#F4F6FB`.
- **Estados:** default (sem hover — peça de leitura dentro de seção já animada).
- **Dinamismo:** nenhum.
- **Quando NÃO usar:** fora da seção do Verso Link 360.

#### Logo de Cliente
- **Anatomia:** imagem do logo do cliente em caixa 120×60px.
- **Tokens:** `max-height` 40px, `object-fit: contain`, fundo transparente,
  opacidade 0.85 (hover 1, 120ms ease).
- **Spacing:** flex wrap, gap 32px, centralizado.
- **Estados:** default, hover.
- **Dinamismo:** nenhum além do hover de opacidade.
- **Quando NÃO usar:** logo que só existe em versão para fundo escuro — nesse caso
  pedir à Verso a versão para fundo claro (pendência §8).

#### Split (info / 360)
- **Anatomia:** imagem (45% da largura do container, 360px de altura, radius 8px) +
  coluna de texto (H2 1.75rem à esquerda, parágrafos 1rem `#3D4A63`, CTA opcional).
- **Tokens:** gap 48px; alinhamento vertical central; fundo branco (ou `#F4F6FB` quando
  a seção for alternada).
- **Spacing:** seção com padding vertical 64px.
- **Variações:** **padrão** (imagem à esquerda) e **invertido** (imagem à direita —
  Sobre/nossa história, com imagem de 480px de altura).
- **Estados:** nenhum (peça estática); imagens `loading="lazy"`, `width`/`height`
  explícitos.
- **Dinamismo:** nenhum.
- **Quando NÃO usar:** com menos de 2 parágrafos de texto (fica desequilibrado — usar
  Hero ou CTA Final).

#### CTA Final
- **Anatomia:** H2 2rem 700 `#FFFFFF` (centralizado, max-width 720px) + parágrafo
  1.0625rem `#C5CFE5` (max-width 560px) + 1 botão **on-dark**.
- **Tokens:** fundo `#04193F`, padding 80px 0, texto centralizado.
- **Spacing:** gap vertical 16px entre H2, parágrafo e botão.
- **Estados:** do botão interno (receita Botão/on-dark).
- **Dinamismo:** o botão é sempre um link `wa.me` (home: "Quero conhecer o Verso Link
  360"; sobre/pse: "Fale com um especialista").
- **Quando NÃO usar:** mais de 1 vez por página; com 2 botões.

#### CTA Trust
- **Anatomia:** imagem 420×340px (radius 8px) à esquerda + à direita: H2 2rem `#12203A`
  + parágrafo 1.0625rem + lista de 3 pontos (bola 16px `#0644A8`, texto 0.9375rem
  `#12203A`, gap 8px) + botão lg on-white.
- **Tokens:** seção com fundo `#F4F6FB`, padding 80px 0; gap coluna 48px.
- **Spacing:** lista com margin-bottom 32px.
- **Estados:** do botão (primary).
- **Dinamismo:** botão "Falar no WhatsApp" (link `wa.me`).
- **Quando NÃO usar:** com mais de 3 pontos (reduzir copy).
#### Contact List
- **Anatomia:** item = ícone circular 48px (chip `#E3ECFB` com glifo `#0644A8`) +
  coluna (label 0.8rem `#6B7690` + valor 1.125rem 700 `#12203A`, que é o link).
- **Tokens:** fundo branco; item com padding 20px 0 e borda inferior 1px `#F4F6FB`
  (sem borda no último item).
- **Spacing:** coluna de itens em flex vertical, gap 0 (a borda separa).
- **Variações:** **primary** (WhatsApp): item com fundo `#F4F6FB`, radius 8px,
  padding 20px 16px, margem horizontal -16px, sem borda inferior.
- **Estados:** default; hover no valor (sublinhado); focus-visible no link
  (outline 2px `#0644A8` offset 2px).
- **Dinamismo:** valores são links (`wa.me`, `tel:`, `mailto:`); WhatsApp em nova aba.
- **Quando NÃO usar:** com mais de 4 itens (quebrar em duas listas).

#### Social Card
- **Anatomia:** ícone circular 40px (glifo da rede em cor própria) + coluna (nome
  0.9375rem 600 `#12203A` + handle 0.8rem `#6B7690`).
- **Tokens:** fundo `#FFFFFF`, borda 1px `#DDE3EE`, radius 8px, padding 16px 20px;
  container (painel de redes) em `#F4F6FB`.
- **Spacing:** cards empilhados com gap 12px.
- **Estados:** default, hover (borda `#0644A8`, `shadow-sm`), focus-visible.
- **Dinamismo:** o card inteiro é um link para a rede (nova aba).
- **Quando NÃO usar:** com mais de 2 redes (o site só tem Facebook e Instagram).

#### MVV Card
- **Anatomia:** H3 1.25rem 600 `#12203A` + texto 1rem `#3D4A63`.
- **Tokens:** fundo `#FFFFFF`, borda esquerda 4px `#0644A8`, padding 32px,
  min-height 160px, sem radius na borda esquerda (apenas 8px nos cantos direitos).
- **Spacing:** grid 3 colunas gap 24px; seção com fundo `#F4F6FB`.
- **Estados:** default (peça estática).
- **Dinamismo:** nenhum.
- **Quando NÃO usar:** com mais de 2 linhas de texto (reduzir copy).

#### Card de Depoimento
- **Anatomia:** citação (0.9375rem, italic, `#3D4A63`, line-height 1.65) + autor
  (foto circular 44px + nome 0.875rem 600 `#12203A` + cargo 0.8rem `#6B7690`).
- **Tokens:** fundo `#FFFFFF`, borda 1px `#DDE3EE`, radius 8px, padding 28px 24px,
  largura fixa 380px (mobile 300px).
- **Spacing:** gap entre cards 24px.
- **Estados:** default, **paused** (hover no wrapper pausa o carrossel).
- **Dinamismo (carrossel):** wrapper `overflow: hidden`; trilha `display: flex`,
  `width: max-content`, animação CSS `translateX(0 → -50%)` 40s linear infinite
  (conteúdo duplicado 1× para loop sem costura); `animation-play-state: paused` no
  hover. Com `prefers-reduced-motion: reduce`: animação desligada e wrapper vira
  `overflow-x: auto` (scroll manual). O carrossel é decorativo para leitores de
  tela: wrapper com `aria-label="Depoimentos de clientes"`.
- **Quando NÃO usar:** com menos de 3 depoimentos (usar citação única em Split).

#### Banner de Cookies
- **Anatomia:** mensagem (0.875rem `#FFFFFF`) + botão "Aceitar" (36px) + link
  "Política de Privacidade" (`#08B3EC`, sublinhado).
- **Tokens:** fundo `#04193F`, fixed embaixo, z-index 100, padding 16px 24px.
- **Spacing:** gap entre elementos 20px; mobile em coluna.
- **Estados:** visível (sem consentimento no `localStorage`), oculto (após "Aceitar").
- **Dinamismo:** "Aceitar" grava `localStorage["verso.cookieConsent"]="accepted"`,
  oculta o banner e injeta o GA4; o link abre o Modal LGPD; o body ganha
  `padding-bottom: 80px` enquanto visível (receita §4.0).
- **Quando NÃO usar:** nunca bloquear o conteúdo da página por cima.

#### Modal LGPD
- **Anatomia:** "X" (44×44px) + H2 "Política de Privacidade" (1.25rem `#12203A`) +
  3 parágrafos (0.9375rem `#3D4A63`, line-height 1.6, gap 12px): coleta, finalidade,
  direitos LGPD com o e-mail de contato.
- **Tokens:** overlay `rgba(4, 25, 63, 0.72)`; painel branco max-width 560px, radius 16px,
  padding 32px, max-height 85vh, `overflow-y: auto`, `shadow-lg`.
- **Estados:** fechado, aberto (foco no "X"), focus trap.
- **Dinamismo:** abre pelo banner e pelo footer; fecha por "X", `Escape` ou clique no
  overlay; foco retorna ao disparador (receita §4.0).
- **Quando NÃO usar:** como página dedicada (a story define modal, não página).

## 6. Design System

### Cores da marca (fonte de verdade: os SVGs entregues em `doc/`)

Os hex abaixo foram extraídos dos arquivos `doc/verso-net-dark.svg` e
`doc/verso-net-light.svg` (gradientes do símbolo). Os valores da story
(`#1450B8`/`#27A9D6`/`#071D49`) foram **substituídos pelos dos assets reais** —
a logo não pode ser corada de outro jeito (restrição da story).

| Nome | Hex | Uso |
|------|-----|-----|
| Verso Blue | `#0644A8` | Cor primária de ação: botões primary, links em fundo claro, H3 de destaque, bordas de destaque |
| Verso Blue Dark | `#003A96` | Hover do primary; fim do gradiente azul |
| Verso Cyan | `#08B3EC` | Acento de tecnologia: botão on-dark, chips de ícone, links em fundo navy, detalhes decorativos |
| Verso Cyan Deep | `#00A5E1` | Fim do gradiente ciano |
| Verso Navy | `#04193F` | Fundos de autoridade: hero, bandas de CTA Final, footer, banner de cookies, 404 |
| White | `#FFFFFF` | Fundo do header, seções claras, texto sobre navy |

**Gradiente institucional:**
```css
linear-gradient(135deg, #0644A8 0%, #08B3EC 100%);
```
**Uso do gradiente:** apenas em detalhes — badge "Mais escolhido" pode ser sólido
`#0644A8`; o gradiente fica reservado para o chip de ícone do Hero e linhas de
separação decorativa de 4px. Nunca como fundo de seção inteira (perde o contraste
com texto branco).

### Estratégia de paleta B2B (decisão desta spec)

A direção é **corporate tech**: navy domina as áreas de impacto (hero, CTA, footer),
o azul institucional carrega as ações, o ciano entra como acento pontual de
tecnologia e os neutros são **azulados** (não cinza puro) para manter coesão com a marca.

1. **Fundo navy `#04193F` nas seções de decisão** (hero, CTA Final, footer):
   transmite autoridade, escala e tecnologia — o padrão dominante de sites B2B de
   telecom/enterprise.
2. **Azul `#0644A8` como única cor de ação** em fundo claro: consistência total —
   todo "clique que converte" tem a mesma cor.
3. **Ciano `#08B3EC` pontual**: só em acentos (chips, links sobre navy, bola de
   lista, gradiente). Nunca como cor de texto em fundo branco (2.4:1 — falha WCAG).
4. **Neutros azulados** em vez de cinza puro: o branco "puro" de seção fica
   `#FFFFFF`, mas o fundo alternado é `#F4F6FB` (levemente azulado), criando ritmo
   sem quebrar a identidade.

### Cores neutras e semânticas

| Nome | Hex | Uso |
|------|-----|-----|
| Ink | `#12203A` | H1/H2/H3 e valores de contato em fundo claro |
| Text | `#3D4A63` | Corpo de texto em fundo claro |
| Muted | `#6B7690` | Labels, legendas, handles, textos secundários |
| Line | `#DDE3EE` | Bordas de cards, separadores de listas |
| Surface | `#F4F6FB` | Seções alternadas, chips de ícone (variante `#E3ECFB`), painel de redes |
| Navy Text Light | `#C5CFE5` | Texto secundário sobre navy (sub do hero, links do footer) |
| Navy Text Faint | `#8A97B5` | Barra inferior do footer |
| Success | `#178A50` | Checks de benefícios (só como ícone/gráfico) |
| Error | `#C0392B` | Reserva (o site não tem formulários; usado apenas em mensagens de fallback) |

### Regras de uso das duas versões da logo

**Escolha estratégica (B2B):** a **versão dark** (`doc/verso-net-dark.svg`) é a
expressão principal da marca no site — o navy é a cor de autoridade da estratégia
B2B e o wordmark branco sobre navy tem a presença mais institucional. A versão
light (`doc/verso-net-light.svg`) é a versão utilitária do header branco.

| Versão | Arquivo | Onde | Fundo exato |
|--------|---------|------|-------------|
| Dark | `doc/verso-net-dark.svg` | Footer (40px) | `#04193F` |
| Light | `doc/verso-net-light.svg` | Header (40px) | `#FFFFFF` |

- Usar os SVGs **originais** (reconstruir a tipografia do wordmark é proibido —
  restrição da story).
- O retângulo de fundo **embutido no SVG** deve coincidir com o fundo da seção:
  hero, CTA Final e footer são exatamente `#04193F`; header é exatamente `#FFFFFF`.
  Se o fundo mudar, a logo mostra "moldura" — revisar antes de alterar fundo.
- Altura padrão 40px (largura automática, proporção ~3.15:1); área de respiro
  mínima 16px em todos os lados.
- Escalar proporcionalmente; nunca esticar, recortar ou recolorir.

### Tipografia

Família única: **Inter** (400, 500, 600, 700) com fallback `system-ui, -apple-system,
"Segoe UI", sans-serif` (a story define Inter via Google Fonts CDN, com fallback
para sistema — a escolha do mecanismo de carregamento é do Arquiteto).

| Uso | Peso | Desktop | Mobile (≤ 768px) |
|-----|------|---------|------------------|
| H1 (hero) | 700 | 2.5rem (40px), line-height 1.2 | 1.75rem (28px) |
| H2 (seção) | 700 | 1.75rem (28px), line-height 1.25 | 1.5rem (24px) |
| H3 | 600 | 1.25rem (20px) | 1.125rem (18px) |
| Lead (sub do hero) | 400 | 1.125rem (18px), line-height 1.6 | 1rem (16px) |
| Corpo | 400 | 1rem (16px), line-height 1.6–1.8 | 1rem (16px) |
| Small | 400 | 0.875rem (14px) | 0.875rem |
| XS (footer inferior) | 400 | 0.75rem (12px) | 0.75rem |
| Botão | 600 | 0.9375rem (15px) | 0.9375rem |
| Velocidade do plano | 700 | 2.5rem (3rem no featured) | 2rem (2.5rem featured) |

### Espacamento e layout (alinhado ao `wire.css` aprovado)

| Token | Valor | Observação |
|-------|-------|------------|
| Container | max-width 1200px, padding 0 24px, centralizado | idêntico em todas as seções |
| Header | altura 64px, sticky | — |
| Hero | min-height 480px | variação compacta mantém 480px |
| Seção | padding vertical 64px | 40px no mobile |
| Grid gap | 24px (cards) / 32px (solutions grid) / 40px (colunas do footer) | — |
| Botão | altura 44px / 52px (lg), padding 0 24px / 0 32px | — |
| Ritmo de seções | alternar branco `#FFFFFF` / surface `#F4F6FB` | home: branco → `#F4F6FB` → branco → `#F4F6FB` … |

### Bordas e sombras

| Token | Valor | Uso |
|-------|-------|-----|
| radius-sm | 6px | botões, pill, chips |
| radius-md | 8px | cards, imagens, painéis |
| radius-lg | 16px | modais |
| radius-full | 9999px | avatares, ícones circulares, badge do plano usa 4px |
| shadow-sm | `0 1px 2px rgba(4,25,63,0.06)` | header ao rolar, social card hover |
| shadow-md | `0 4px 12px rgba(4,25,63,0.10)` | cards em hover |
| shadow-lg | `0 12px 32px rgba(4,25,63,0.16)` | modais, painel do menu mobile |

### Contraste e foco (WCAG 2.1 AA)

Pares verificados (razões medidas):
- `#FFFFFF` sobre `#0644A8` → **8.7:1** (botão primary — AA/AAA)
- `#FFFFFF` sobre `#04193F` → **17:1** (texto sobre navy — AAA)
- `#04193F` sobre `#08B3EC` → **7.1:1** (botão on-dark — AAA)
- `#C5CFE5` sobre `#04193F` → **11:1** (texto secundário sobre navy — AAA)
- `#3D4A63` sobre `#FFFFFF` → **8.9:1** (corpo — AAA)
- `#6B7690` sobre `#FFFFFF` → **4.5:1** (labels — AA, limite)
- `#178A50` sobre `#FFFFFF` → **4.4:1** (check de benefício — ok como gráfico ≥ 3:1;
  nunca como texto)
- Proibido: `#08B3EC` como texto sobre branco (2.4:1); `#0644A8` como texto sobre
  `#04193F` (2:1).

**Focus visível:** `outline: 2px solid` + `outline-offset: 2px` —
`#0644A8` em fundo claro, `#08B3EC` em fundo navy. Todo elemento interativo
(link, botão, card-botão, hambúrguer) tem foco visível; nunca `outline: none` sem substituto.

### Princípios visuais
- Alto contraste: navy × branco × azul; o ciano só pontua.
- Formas arredondadas (conceito da marca): radius 6/8/16px; nada de cantos vivos.
- Poucos elementos por seção: uma ideia por seção, um CTA por seção.
- Imagens com tratamento uniforme: radius 8px, proporção estável por peça.
- Hierarquia por tamanho real: H1 40px > H2 28px > H3 20px > corpo 16px > small 14px.

### O que EVITAR
- Fundo gradiente azul→ciano em seção inteira (perde contraste e parece "tech genérico").
- Texto cinza puro `#888` ou mais claro que `#6B7690` em qualquer fundo claro.
- Mais de 2 cores de ação por página (azul + ciano no máximo, ciano só sobre navy).
- Cards do mesmo tamanho para hierarquias diferentes (o featured do plano deve
  ficar maior; o destaque do portfólio ocupa 2 colunas).
- Ícones de traço variado: usar uma família de glifos (traço 1.5px, cantos arredondados).
- Animações além das definidas: o conjunto aprovado é carrossel de depoimentos,
  menu mobile, hover de 120ms, reveal on scroll (decisão 11) e as decorações
  ambientes do protótipo (decisão 12 — grade, glows, flutuação, mockup, respiração).
  Fora disso, nada.

## 7. Inventário de conteúdo mutável

Lista de **campos** (o Arquiteto decide o arquivo e o schema — JSON/YAML, por decisão
da story). Valores padrão entre colchetes.

| Campo | Tipo | Onde aparece | Observação |
|-------|------|--------------|------------|
| `whatsapp_number` | string | todos os CTAs | [554933400085] |
| `whatsapp_message` | string | todos os CTAs | ["Olá, gostaria de mais informações sobre os serviços Verso Telecom"] |
| `phone_display` | string | contato, footer | ["(49) 3340-0085"] |
| `email_comercial` | string | footer | [comercial@verso.net.br] |
| `email_geral` | string | contato, footer, modal LGPD | [contato@versonet.com.br] |
| `central_url` | string | header, footer | [URL da Central do Assinante] |
| `facebook_url` / `instagram_url` | string | contato, footer | [URLs das redes] |
| `cnpj` | string | footer | [PENDENTE] |
| `ga4_measurement_id` | string | script GA4 | [PENDENTE] |
| `slogan` | string | footer | ["Internet 100% do tempo: estabilidade que seu negócio merece"] |
| `hero_*` (headline, sub, cta_label por página) | string | heroes | copy dos rascunhos aprovados |
| `diferenciais` | array[6] | home | nome + descrição curta |
| `solucoes` | array[9] | para-sua-empresa | nome, descrição (completa, exibida no card), imagem, flag destaque |
| `verso_link_360` | object | home, para-sua-empresa | título, subtítulo, textos, 4 benefícios |
| `planos_residenciais` | array[3] | para-voce | velocidade, preço, roteadores, instalação, suporte, flag featured |
| `clientes` | array | home | logo (arquivo) + nome (para `alt`) |
| `depoimentos` | array | home | citação, nome, cargo, foto — copy do rascunho aprovado [PENDENTE: confirmar declarações reais] |
| `historia_sobre` | text | sobre | texto institucional completo (do rascunho) |
| `missao` / `visao` / `valores` | string | sobre | definidos no rascunho |
| `fundadores` | array[2] | sobre | nome, área, foto |
| `telefonia_fixa` | text | para-voce | descrição |
| `cta_trust_points` | array[3] | contato | promessas de atendimento (copy do rascunho aprovado) |
| `lgpd_text` | text | modal LGPD | texto resumido — [PENDENTE: revisão jurídica] |

## 8. Decisões e pendências

### Precedência: rascunho aprovado > story

O rascunho aprovado (`.opencode/ux/rascunho/site-001/`) passou por ajustes do PO
**após** a escrita da story. Onde os dois documentos divergem, **o rascunho
prevalece** — a story descreve o estado inicial das decisões, o rascunho descreve o
estado final. Divergências adotadas nesta spec:

| Divergência | Story | Rascunho aprovado (vale) |
|-------------|-------|--------------------------|
| Home — grid de 9 soluções | CA HU-1 exige | não existe na home |
| Home — resumo de planos residenciais | CA HU-2 exige | não existe na home |
| Home / Para Sua Empresa — case Klabin | CA geral exige (resumo/detalhado) | não existe nas duas páginas |
| Contato — e-mails | CA HU-4 exige comercial + geral | um só (geral); o comercial fica no footer |
| 404 — logo | §7.7 da story exige logo | sem logo, fundo branco |
| Cards de solução | "cards clicáveis", detalhe em modal/sub-página (critério do designer) | cards estáticos com descrição completa |

### Decisões fechadas (desta spec)
1. **Paleta B2B** — navy `#04193F` como cor de autoridade (hero, CTA Final, footer),
   azul `#0644A8` como única cor de ação em fundo claro, ciano `#08B3EC` como acento
   pontual, neutros azulados. Justificativa: foco do site é B2B; o padrão visual
   corporate tech (fundo escuro de impacto + azul institucional) comunica
   tecnologia, confiança e escala.
2. **Logo principal: `verso-net-dark.svg`** (versão sobre navy) — expressão principal
   da marca B2B; `verso-net-light.svg` fica no header branco. Justificativa: o navy
   carrega a estratégia; o wordmark branco sobre navy tem a presença mais
   institucional; o fundo embutido no SVG dark (`#04193F`) coincide com as seções
   escuras, eliminando qualquer "moldura".
3. **Sem modal de solução** — os cards do portfólio são estáticos e a descrição
   exibida já é o conteúdo completo da solução (rascunho aprovado). O critério
   "modal ou sub-página" da story é superado pelos ajustes do rascunho. Consequência:
   o campo `solucoes` da configuração tem apenas nome + descrição + imagem.
4. **Cores da marca = valores dos SVGs entregues** (`#0644A8`, `#003A96`, `#08B3EC`,
   `#00A5E1`, `#04193F`), não os valores aproximados da story (`#1450B8`, `#27A9D6`,
   `#071D49`). A logo é o asset físico aprovado; o resto do site se alinha a ela.
5. **Logo usada fielmente**: SVGs originais, sem reconstrução do wordmark, sem
   recolorir; fundo da seção deve ser exatamente o fundo embutido no SVG.
6. **Foto dos fundadores**: foto única dos dois (Andre + Renato) na seção "Nossa
   história" (imagem de 480px à direita) + legenda com nomes e áreas — o rascunho
   aprovado consolidou a presença dos fundadores nesse ponto (o grid de fundadores do
   `wire.css` não foi usado no rascunho final).
7. **Banner de cookies sem botão "recusar"** (a story define apenas "Aceitar" + link
   da política); consentimento por navegação, GA4 injetado somente após aceite.
8. **Carrossel de depoimentos** com fallback `prefers-reduced-motion` (scroll manual).
9. **CTA Final da home** ("Quero conhecer o Verso Link 360") é ação de **navegação**
   para `/para-sua-empresa`, não de contato — a home mantém CTAs de contato (WhatsApp)
   no header e no hero, conforme a story.
10. **Linha de marca acima do footer** — faixa de 4px horizontal em
    `linear-gradient(90deg, #0644A8 0%, #08B3EC 100%)`, global em todas as páginas
    (receita no §4.0 Footer). Justificativa: o CTA Final (navy) e o footer (navy) se
    fundem visualmente na home; a linha separa as duas áreas usando o único uso de
    gradiente que a spec reserva para "linhas de separação decorativa de 4px" (§6).
    Solicitado pelo PO (ajuste de protótipo).
11. **Reveal on scroll** — elementos com a classe `.reveal` aparecem ao entrar na
    viewport: `opacity 0→1` + `translateY(24px)→0`, 500ms ease-out, via
    IntersectionObserver (threshold 0.15, rootMargin `-40px` na base). Stagger de
    80ms entre os filhos de um contêiner `[data-reveal-group]` (grids de cards).
    Com `prefers-reduced-motion: reduce` a animação é desligada (elementos sempre
    visíveis); sem IntersectionObserver no browser, os elementos também ficam
    visíveis. Solicitado pelo PO (ajuste de protótipo).
12. **Decoração "corporate/tech" (elevação do protótipo)** — além da animação de
    reveal (11), o protótipo eleva a linguagem visual mantendo a paleta da decisão 1:
    (a) hero e CTA Final recebem padrão de grade sutil (linhas de 1px a 3,5% de
    branco, mascaradas por radial), brilho radial ciano e duas formas circulares
    flutuantes (eco do símbolo "duas formas que se encontram") — ciclo lento
    (12s), `aria-hidden`, desligadas com `prefers-reduced-motion`; (b) o hero
    exibe um **mockup de "Central de Monitoramento"** em CSS puro (gauge de
    disponibilidade 99,9%, sparkline de tráfego, chips "Link principal / Failover",
    scan line e ponto "LIVE" pulsante) — os números são ilustrativos, reutilizando
    o 99,9% já presente nos depoimentos, sem inventar métrica nova; (c) o split do
    Verso Link 360 mostra um diagrama de convergência (duas formas circulares azul/ciano
    que se encontram, `mix-blend-mode: screen`, respiração 5s) ecoando a redundância
    total; (d) botões ganham micro-elevação no hover (translateY -1px, 120ms) e nova
    variação **ghost** (borda translúcida, para ação secundária sobre navy); (e)
    carrossel de depoimentos com máscara de degradê nas bordas. Tudo respeita
    `prefers-reduced-motion` e o limite de 120ms dos hovers. Solicitado pelo PO.
13. **Placeholders de asset no protótipo** — enquanto chegam os insumos da
    pendência §8, o protótipo usa: (a) **wordmarks em texto** para os logos de
    clientes (Klabin, Alfa, MAXSUL, ArcelorMittal, Banco do Brasil — cada um com
    tratamento tipográfico próprio, opacidade 0,85→1 no hover) em vez de `<img>`;
    (b) **avatares com iniciais** em círculo (chip `#E3ECFB`) no lugar das fotos de
    depoimento; (c) **Inter sem CDN** — a fonte fica declada na stack
    `"Inter", system-ui, ...` e, não havendo Inter local, cai no fallback de
    sistema (o mecanismo de carregamento é do Arquiteto, §6). Em produção,
    substituir por: SVGs dos logos (pendência 3), fotos (pendência 4) e a fonte
    Inter conforme a decisão de stack.

### Pendências (insumo do cliente / PO)
1. **CNPJ** — footer. Impacto: barra inferior do footer.
2. **GA4 measurement ID** — analytics. Impacto: nenhum no layout.
3. **Logos dos clientes** (Klabin, Alfa, MAXSUL, ArcelorMittal, Banco do Brasil +
   demais) em formato para **fundo claro** (SVG/PNG com fundo transparente).
4. **Fotos dos cofundadores** (Andre e Renato) — placeholder até a entrega.
5. **Depoimentos** — o rascunho aprovado traz 6 depoimentos (nomes, cargos e
   citações); confirmar com a Verso que representam declarações reais autorizadas
   antes da publicação (se não, ajustar os textos).
6. **Texto da Política de Privacidade (LGPD)** — revisão jurídica para o modal.

### Critério de não-invenção
> Onde a story não fornece conteúdo factual, a spec usa placeholder explícito
> `[PENDENTE: ...]` ou bloqueia a publicação do bloco até validação — nada de
> inventar números, nomes de clientes, promessas de SLA ou depoimentos.
