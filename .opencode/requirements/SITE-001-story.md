# SITE-001 · Verso Telecom — Website Institucional

## Metadados
- **Tipo**: projeto / website institucional
- **Prioridade**: alta
- **Dominio**: site institucional + comercial
- **Complexidade**: media
- **Autor**: PO Agent
- **Data**: 2026-08-11
- **Status**: rascunho

---

## 1. Contexto e Problema

A Verso Telecom (operando tambem como verso NET / Versonet) precisa de um **novo website institucional do zero**. O site atual (versonet.com.br) e um WordPress + Elementor voltado predominantemente para pessoa fisica, com planos residenciais como foco principal.

O novo site reflete uma **mudanca estrategica de posicionamento**: a Verso Telecom hoje e uma empresa especializada em **conectividade corporativa e gestao de redes**, com atuacao nacional, clientes de grande porte (Klabin, ArcelorMittal, Banco do Brasil, entre outros) e solucoes de alta disponibilidade (Verso Link 360). O site atual nao representa essa realidade.

### Valor de negocio
- Reposicionar a marca como empresa de conectividade corporativa de excelencia
- Gerar leads B2B (empresas e cooperativas) via CTA de contato
- Oferecer portfolio completo de solucoes de telecomunicacao (B2B + B2C)
- Transmitir tecnologia, confianca e escala nacional

---

## 2. Atores

| Ator | Descricao | Permissoes relevantes |
|------|-----------|----------------------|
| Visitante B2B | Representante de empresa ou cooperativa buscando solucoes de conectividade | Acessa todas as paginas, consulta solucoes, contata via WhatsApp |
| Visitante B2C | Pessoa fisica buscando internet residenciais | Acessa todas as paginas, consulta planos, contata via WhatsApp |
| Assinante existente | Cliente ja contratado que precisa acessar a Central do Assinante | Redirecionado para sistema externo de gestao |

---

## 3. Historias de Usuario

### HU-1: Visitante B2B — Descobrir solucoes de conectividade
**Como** representante de uma empresa, **quero** entender as solucoes de conectividade da Verso Telecom **para** avaliar se podem atender minha infra-estrutura.

#### Fluxo principal
1. O visitante acessa a Home
2. O sistema apresenta hero com headline B2B e CTA "Solicite uma cotacao"
3. O sistema exibe os 6 diferenciais estrategicos da empresa
4. O sistema exibe grid com as 9 solucoes de telecom (cards com icone + titulo + descricao curta)
5. O sistema exibe destaque do Verso Link 360 (produto bandeira)
6. O sistema exibe prova social (logos de clientes incluindo Klabin)
7. O visitante clica no CTA de WhatsApp
8. O sistema abre WhatsApp com mensagem generica pre-preenchida

#### Fluxos alternativos
- **A1**: O visitante clica em uma soluc ao do grid → abre detalhes completos da soluc ao (modal ou sub-pagina)
- **A2**: O visitante navega para "Para Sua Empresa" via menu → pagina dedicada com portfolio B2B completo
- **A3**: O visitante navega para "Sobre" para conhecer a empresa antes de tomar decisao

#### Fluxos de erro
- Nao aplicavel (site estatico sem operacoes de dado)

#### Criterios de aceitacao desta historia
- [ ] A Home exibe hero com headline voltada para publico B2B
- [ ] A Home exibe os 6 diferenciais estrategicos (canal unico, analise de viabilidade, failover automatico, monitoramento ativo, gestao tecnica centralizada, monitoramento proativo)
- [ ] A Home exibe grid com 9 cards de solucoes de telecom
- [ ] A Home exibe seccao de destaque do Verso Link 360
- [ ] A Home exibe logos de clientes de prova social (incluindo Klabin como case principal)
- [ ] Todos os CTAs de contato abrem WhatsApp com link `https://wa.me/554933400085` e mensagem generica pre-preenchida
- [ ] A pagina e responsiva e funciona em dispositivos mobile

### HU-2: Visitante B2C — Consultar planos residenciais
**Como** pessoa fisica, **quero** ver os planos residenciais disponiveis com preco e beneficios **para** decidir se quero contratar.

#### Fluxo principal
1. O visitante acessa a Home e rola ate a seccao de planos residenciais
2. O sistema exibe resumo dos 3 planos (500/600/800 MB) com velocidade e preco
3. O sistema exibe CTA "Ver todos os planos" que leva a pagina "Para Voce"
4. O visitante navega para "Para Voce"
5. O sistema exibe os 3 planos em cards detalhados (velocidade, preco, roteadores incluidos, instalacao gratis, suporte)
6. O sistema exibe seccao de telefonia fixa
7. O visitante clica no CTA de WhatsApp
8. O sistema abre WhatsApp com mensagem generica pre-preenchida

#### Fluxos alternativos
- **A1**: O visitante compara os 3 planos lado a lado antes de clicar no WhatsApp
- **A2**: O visitante navega direto para "Para Voce" pelo menu

#### Criterios de aceitacao desta historia
- [ ] A Home exibe seccao de planos residenciais como resumo (velocidade + preco + CTA)
- [ ] A pagina "Para Voce" exibe 3 cards detalhados com: velocidade, preco, roteadores incluidos, instalacao gratis, suporte
- [ ] Os planos sao: 500 MB — R$ 119,90/mes (ate 1 roteador), 600 MB — R$ 129,90/mes (ate 2 roteadores), 800 MB — R$ 179,90/mes (ate 4 roteadores)
- [ ] Cada plano inclui: instalacao gratuita, suporte tecnico
- [ ] A pagina "Para Voce" exibe seccao de telefonia fixa
- [ ] Os CTAs de WhatsApp na pagina "Para Voce" usam o mesmo link generico

### HU-3: Visitante — Conhecer a empresa
**Como** visitante interessado, **quero** conhecer a historia e os valores da Verso Telecom **para** confiar na empresa antes de contratar.

#### Fluxo principal
1. O visitante acessa a pagina "Sobre" via menu
2. O sistema exibe hero institucional
3. O sistema exibe texto da historia institucional completo
4. O sistema exibe Missao, Visao e Valores em seccao dedicada
5. O sistema exibe area para fotos dos fundadores (Andre e Renato)
6. O visitante pode navegar para Contato ou solucoes

#### Criterios de aceitacao desta historia
- [ ] A pagina "Sobre" exibe a historia institucional completa conforme texto definido
- [ ] A pagina exibe Missao, Visao e Valores em seccao visualmente destacada
- [ ] A pagina reserva espaco para fotos dos fundadores (Andre — Comercial, Renato — Area Tecnica)
- [ ] Nao ha biografia individual dos fundadores, apenas a historia corporativa

### HU-4: Visitante — Iniciar contato
**Como** visitante interessado (B2B ou B2C), **quero** iniciar contato com a Verso rapidamente **para** solicitar informacoes ou cotacao.

#### Fluxo principal
1. O visitante encontra CTA de WhatsApp em qualquer pagina (header, footer ou seccao de CTA)
2. O sistema abre link WhatsApp com numero (49) 3340-0085 e mensagem generica
3. O visitante tambem pode acessar a pagina "Contato"
4. O sistema exibe telefone, emails e redes sociais para contato

#### Criterios de aceitacao desta historia
- [ ] O header possui botao CTA de WhatsApp visivel em todas as paginas
- [ ] O link WhatsApp e `https://wa.me/554933400085` com mensagem generica pre-preenchida ("Olá, gostaria de mais informações sobre os serviços Verso Telecom")
- [ ] A pagina "Contato" exibe: telefone/WhatsApp (49) 3340-0085, email comercial (comercial@verso.net.br), email geral (contato@versonet.com.br), redes sociais
- [ ] Nao ha formulario de contato no site
- [ ] A pagina "Contato" nao exibe endereco fisico nem mapa

### HU-5: Assinante — Acessar Central do Assinante
**Como** assinante existente, **quero** acessar a Central do Assinante **para** gerenciar minha conta e emitir 2ª via de boleto.

#### Fluxo principal
1. O assinante acessa "Central do Assinante" via header ou footer
2. O sistema redireciona para `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/`
3. O assinante e autenticado no sistema externo

#### Fluxos alternativos
- **A1**: O assinante acessa "2ª Via do Boleto" via footer → mesmo redirecionamento

#### Criterios de aceitacao desta historia
- [ ] O link "Central do Assinante" aparece no header com design visualmente distinto do restante do menu
- [ ] O link redireciona corretamente para `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/`
- [ ] O link "Central do Assinante" aparece no footer (sem design distinto)
- [ ] O link "2ª Via do Boleto" aparece no footer e redireciona para o mesmo endereco

---

## 4. Entidades e Dados

### Conteudo configuravel (arquivo central)

Os dados abaixo devem ser gerenciados em arquivo de configuracao central (JSON ou YAML) para facilitar atualizacao sem alterar o codigo:

| Campo | Tipo | Valor padrao | Observacoes |
|-------|------|-------------|-------------|
| whatsapp_number | string | `554933400085` | Usado em todos os CTAs de WhatsApp |
| whatsapp_message | string | `Olá, gostaria de mais informações sobre os serviços Verso Telecom` | Mensagem generica pre-preenchida |
| phone | string | `(49) 3340-0085` | Telefone exibido na pagina Contato |
| email_comercial | string | `comercial@verso.net.br` | Email comercial |
| email_geral | string | `contato@versonet.com.br` | Email geral |
| central_url | string | `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/` | URL da Central do Assinante |
| facebook_url | string | `https://facebook.com/versonet` | Link Facebook |
| instagram_url | string | `https://instagram.com/versointernet` | Link Instagram |
| planos_residenciais | array | [500MB/119.90, 600MB/129.90, 800MB/179.90] | Lista de planos com velocidade, preco, roteadores |
| ga4_measurement_id | string | (definir) | ID do Google Analytics 4 |
| cnpj | string | (definir) | CNPJ da empresa, exibido no footer |

### Entidade: Plano Residencial
| Campo | Tipo | Obrigatorio | Validacao | Editavel | Observacoes |
|-------|------|------------|-----------|----------|-------------|
| nome | string | sim | Max 50 chars | sim | Ex: "500 MB" |
| velocidade | string | sim | Formato "X MB" | sim | Ex: "500 MB" |
| preco | number | sim | Positivo, 2 casas decimais | sim | Em Reais |
| roteadores_incluidos | number | sim | 1-10 | sim | Numero maximo de roteadores Wi-Fi |
| instalacao_gratuita | boolean | nao | true/false | nao | Sempre true |

---

## 5. Regras de Negocio

1. **Foco B2B na Home**: A pagina inicial deve priorizar o publico B2B. As solucoes de telecom ocupam destaque. Os planos residenciais aparecem apenas como seccao secundaria no final da pagina.
2. **Contato somente via WhatsApp/ligacao**: O site nao possui formulario de contato. Todo CTA de contato leva ao link do WhatsApp ou ao numero de telefone.
3. **Multi-idioma nao suportado**: O site e entregue apenas em portugues do Brasil (pt-BR). Nao ha suporte a outros idiomas.
4. **Preco com formatacao brasileira**: Todos os precos devem ser exibidos no formato "R$ XXX,XX/mes" com virgula como separador decimal.
5. **Central do Assinante visualmente distinta no header**: O link "Central do Assinante" no menu superior deve ter design diferenciado dos demais itens (ex: separador visual, botao, cor distinta), para que o assinante o encontre rapidamente.
6. **Politica de Privacidade via modal**: A politica de privacidade (LGPD) deve ser acessivel via modal disparado pelo banner de cookies, nao como pagina dedicada.
7. **Assets visuais**: As fotos dos fundadores e os logos dos clientes sao fornecidos pela Verso Telecom. Demais imagens (hero, ilustracoes de solucoes) devem ser obtidas de fontes de stock gratuito.

---

## 6. Integracoes e Dependencias

| Integracao | Tipo | Direcao | Uso nesta feature | Comportamento em falha |
|-----------|------|---------|-------------------|----------------------|
| WhatsApp | Link externo | saida | Todos os CTAs de contato usam `https://wa.me/554933400085` | Nao aplicavel (link externo) |
| Central do Assinante | Redirecionamento HTTP | saida | Link no header e footer redireciona para sistema externo | Nao aplicavel (redirecionamento) |
| Google Analytics 4 | Script JS | entrada/ saida | Rastreamento de paginas acessadas | Nao bloquear carregamento do site (async) |
| Fonts (Inter) | CDN Google Fonts | entrada | Carregamento da familia tipografica Inter | Fallback para font-family system |

---

## 7. Superficie Visual (telas envolvidas)

### 7.1 Header (global)
| Elemento | Descricao |
|----------|-----------|
| Logo | Simbolo + "verso NET" (versao positiva ou negativa conforme fundo) |
| Menu | Home, Para Voce, Para Sua Empresa, Sobre, Contato |
| Central do Assinante | Link visualmente distinto (botao ou separador) |
| CTA WhatsApp | Botao com icone WhatsApp + texto (ex: "Fale conosco") |
| Mobile | Menu colapsavel (hamburguer) com todos os itens listados acima |

### 7.2 Home
| Seccao | Elementos-chave |
|--------|----------------|
| Hero | Headline B2B, subheadline, botao "Solicite uma cotacao" (WhatsApp) |
| Diferenciais | 6 cards/itens com os pilares estrategicos |
| Portfolio de solucoes | Grid de 9 cards (icone + titulo + descricao curta) |
| Verso Link 360 | Seccao de destaque com arquitetura, beneficios e CTA |
| Case Klabin | Resumo do case (logo + texto curto + CTA "Ver mais") |
| Prova social | Logos de clientes em carousel ou grid |
| Planos residenciais | 3 cards resumo (velocidade + preco + CTA "Ver todos os planos") |

### 7.3 Para Voce
| Seccao | Elementos-chave |
|--------|----------------|
| Hero B2C | Headline voltada para residenciais |
| Planos | 3 cards detalhados (velocidade, preco, roteadores, instalacao, suporte) |
| Telefonia Fixa | Seccao com descricao e CTA de contato |

### 7.4 Para Sua Empresa
| Seccao | Elementos-chave |
|--------|----------------|
| Hero B2B | Headline corporativa |
| Verso Link 360 | Seccao de destaque no topo (produto bandeira) |
| Portfolio de solucoes | Grid de 9 cards elegantes (icone + titulo + descricao) |
| Detalhe da soluc ao | Modal ou sub-pagina com: descricao completa, beneficios, caracteristicas tecnicas, CTA de contato |
| Case Klabin | Detalhado (desafio, solucao, resultado) baseado no PDF de referencia |

### 7.5 Sobre
| Seccao | Elementos-chave |
|--------|----------------|
| Hero institucional | Headline institucional |
| Historia | Texto institucional completo |
| Missao, Visao, Valores | Seccao visualmente destacada |
| Fundadores | Layout com espaco para fotos de Andre e Renato, nome e area |

### 7.6 Contato
| Seccao | Elementos-chave |
|--------|----------------|
| Hero de contato | Headline de contato |
| Informacoes | Telefone/WhatsApp, emails comercial e geral, redes sociais |

### 7.7 Pagina 404
| Elemento | Descricao |
|----------|-----------|
| Mensagem | Texto amigavel informando que a pagina nao existe |
| Logo | Logo da Verso Telecom |
| CTA | Botao "Voltar para Home" que redireciona para `/` |

### 7.8 Footer (global)
| Elemento | Descricao |
|----------|-----------|
| Logo + slogan | "Internet 100% do tempo: estabilidade que seu negocio merece" |
| Links rapidos | Home, Para Voce, Para Sua Empresa, Sobre, Contato |
| Central do Assinante | Link (sem design distinto) |
| 2ª Via do Boleto | Link |
| Contato | Telefone, emails, redes sociais |
| Copyright + CNPJ | Ano + nome da empresa + CNPJ |
| Politica de Privacidade | Link que abre modal com texto resumido LGPD |

### 7.9 Banner de Cookies
| Elemento | Descricao |
|----------|-----------|
| Mensagem | Aviso sobre uso de cookies para analitica |
| Botao aceitar | Aceita e carrega GA4 |
| Link politica | Abre modal com texto resumido de politica de privacidade |

---

## 8. Design System — Verso NET

### 8.1 Conceito da marca
O simbolo representa **dois elementos independentes que se encontram e formam uma unidade**. Associacao visual a conexao entre pessoas, pontos de uma rede e caminhos de comunicacao.

**Conceito central**: conectar pessoas e caminhos atraves de uma identidade simples, moderna e tecnologica.

**Conceitos transmitidos**: Conectividade, Uniao, Comunicacao, Tecnologia, Confianca, Proximidade, Modernidade, Convergencia.

### 8.2 Logotipo
- **Simbolo**: duas formas arredondadas sobrepostas (azul escuro + ciano), lembrando coracao estilizado
- **verso**: letras minusculas, sans-serif, peso 700 (bold)
- **NET**: letras maiusculas, peso 700, alinhado a direita do "verso"

### 8.3 Paleta de cores

| Cor | HEX | RGB | Uso |
|-----|-----|-----|-----|
| Verso Blue | `#1450B8` | 20, 80, 184 | Logo, textos institucionais, elementos de destaque, cor primaria de acao |
| Verso Cyan | `#27A9D6` | 39, 169, 214 | Segunda forma do simbolo, elementos tecnologicos, gradientes |
| Navy | `#071D49` | 7, 29, 73 | Fundo versao negativa, headers, areas escuras |
| White | `#FFFFFF` | 255, 255, 255 | Fundo versao positiva, texto sobre fundo escuro |

**Gradiente institucional**:
```css
linear-gradient(135deg, #1450B8 0%, #27A9D6 100%);
```

### 8.4 Versoes da marca
- **Positiva**: simbolo azul+ciano, texto azul, fundo claro
- **Negativa**: simbolo azul+ciano, texto branco, fundo Navy (#071D49)

### 8.5 Tipografia
| Elemento | Familia | Peso |
|----------|---------|------|
| Logo "verso" | Tipografia original | 700 |
| Logo "NET" | Tipografia original | 700 |
| H1 | Inter | 700 |
| H2 | Inter | 700 |
| H3 | Inter | 600 |
| Corpo | Inter | 400 |
| Corpo destacado | Inter | 500 |
| Botoes | Inter | 600 |

### 8.6 Elementos graficos
- Formas arredondadas, sobreposicao, curvas suaves
- Composicao organica com linguagem tecnologica
- Poucos elementos, alto contraste
- Evitar formas rigidas ou excesso visual

### 8.7 Direcao visual
- **Tecnologia**: azul = tecnologia, confianca, estabilidade, seguranca
- **Conectividade**: interseccao = Ponto A → Conexao → Ponto B
- **Proximidade**: formas arredondadas = amigavel, acessivel, nao excessivamente tecnico

---

## 9. Stack Tecnica

| Item | Escolha |
|------|---------|
| Framework | **Astro** |
| Tipo | Site **estatico** (SSG) |
| Linguagem | **pt-BR** exclusivamente |
| Contato | **Apenas** WhatsApp e ligacao (sem formulario de contato no site) |
| Hospedagem | **Servidor proprio da Verso** — arquivos estaticos disponibilizados para deploy manual |
| Build | `astro build` gera pasta `dist/` com arquivos estaticos |
| Browser support | Chrome, Firefox, Safari, Edge — ultimas 2 versoes de cada. Internet Explorer nao suportado. |
| Performance | Core Web Vitals como diretriz: LCP < 2.5s, CLS < 0.1, INP < 200ms. Lazy loading de imagens abaixo da dobra. |

---

## 10. SEO

Cada pagina deve possuir:
- `<title>` personalizado (max 60 caracteres)
- `<meta name="description">` personalizado (max 160 caracteres)
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`
- Sitemap.xml gerado automaticamente no build
- Robots.txt gerado automaticamente no build
- Schema.org (JSON-LD): Organization (dados da empresa) e Service (por solucao)
- URLs amigaveis (slug por pagina)
- Canonical URLs em cada pagina

### Metadados SEO por pagina (sugestao)

| Pagina | Title (sugestao) | Description (sugestao) |
|--------|------------------|----------------------|
| Home | Verso Telecom — Conectividade corporativa de alta disponibilidade | Internet 100% do tempo: solucoes de conectividade, redundancia e gestao de redes para empresas em todo o Brasil. |
| Para Voce | Internet residencial Verso Telecom — Planos a partir de 500 MB | Planos de internet residenciais com velocidade, estabilidade e instalacao gratuita. |
| Para Sua Empresa | Solucoes de conectividade empresarial — Verso Telecom | Verso Link 360, fibra optica, Wi-Fi corporativo, firewall e mais de 9 solucoes de telecom. |
| Sobre | Sobre a Verso Telecom — 22 anos de experiencia em telecom | Conecte-se com a Verso Telecom, referencia em conectividade e tecnologia no Brasil. |
| Contato | Contato Verso Telecom — Fale com nossos especialistas | Entre em contato via WhatsApp ou telefone para solicitar uma cotacao. |

---

## 11. Analitica e Privacidade

### Google Analytics 4
- Instalar script GA4 com ID configuravel no arquivo de configuracao
- Rastrear paginas acessadas automaticamente
- Nao rastrear clicks em botoes (nao e necessario)
- Script deve carregar de forma assincrona para nao bloquear a pagina

### Cookie Consent (LGPD)
- Banner de cookies exibido na primeira visita
- Mensagem: "Utilizamos cookies para melhorar sua experiencia e para analitica. Ao continuar navegando, voce concorda com nossa politica de privacidade."
- Botao "Aceitar" que carrega o GA4 e oculta o banner
- Link "Politica de Privacidade" que abre modal com texto resumido

### Politica de Privacidade (modal)
- Modal acessivel via link no banner de cookies e no footer
- Texto resumido cobrindo: coleta de dados via cookies/analitica, finalidade, direitos do usuario conforme LGPD
- Nao e uma pagina dedicada

### Favicon
- Entregue pelo Designer, derivado do simbolo da marca
- Formatos: .ico, .png (32x32, 16x16), .svg para navegadores modernos

---

## 12. Acessibilidade

- **Nivel WCAG 2.1 AA**
- Contraste minimo de 4.5:1 para texto normal, 3:1 para texto grande
- Todas as imagens com atributo `alt` descritivo
- Navegacao completa via teclado (Tab, Enter, Esc)
- ARIA labels em elementos interativos (botoes, links, formularios)
- Focus visivel em todos os elementos interativos
- Skip link para pular navegacao e ir ao conteudo principal
- Sem dependencia de cor para transmitir informacao

---

## 13. Assets Visuais

| Asset | Fonte | Observacoes |
|-------|-------|-------------|
| Logo SVG | Designer | Criar versao vetorial a partir do arquivo existente |
| Favicon | Designer | Derivar do simbolo da marca |
| Hero image Home | Stock gratuito | Imagem que transmita tecnologia, conectividade, infra-estrutura |
| Icones das 9 solucoes | Designer/Stock | Icone grafico para cada soluc ao do portfolio |
| Ilustracoes de solucoes | Stock gratuito | Imagens complementares para sub-paginas/modais de solucoes |
| Fotos dos fundadores | Verso Telecom | Andre (Comercial) e Renato (Area Tecnica) — entregues posteriormente |
| Logos dos clientes | Verso Telecom | Klabin, Alfa, MAXSUL, ArcelorMittal, Banco do Brasil, e demais clientes |
| Placeholder fundadores | Designer | Enquanto fotos nao sao entregues, usar placeholder (avatar generico ou espaco reservado) |

---

## 14. Referencia de mercado

**REQUISITO PARA DESIGNER**: Pesquisar sites de concorrentes e empresas do mesmo segmento (telecom, ISP, conectividade corporativa) para identificar tendencias de layout, UX e posicionamento.

Empresas de referencia para pesquisa:
- Operadoras corporativas: Vivo Empresas, Claro Empresas, Tim Empresas
- Players de conectividade especializada: Tier, Intelbras, TOTVS Telecom
- Sites de MSP (Managed Service Providers) e provedores de conectividade B2B

Objetivo da pesquisa:
- Identificar tendencias de layout B2B em telecom
- Entender padroes de hero section, apresentacao de solucoes e CTAs
- Referenciar sites que transmitem "tecnologia + confianca"
- Coletar inspiracao para secoes de prova social, cases e portfolio de solucoes
- Documentar referencias visuais para apresentacao ao cliente

---

## 15. Restricoes

- [ ] O site deve transmitir modernidade e tecnologia sem parecer excessivamente frio ou corporativo
- [ ] A logo deve ser utilizada fielmente (cores, proporcoes, espacamentos)
- [ ] A tipografia do logo nao pode ser reconstruida com Inter — usar apenas o arquivo original
- [ ] O foco B2B deve predominar na home, mas o B2C deve ter presenca clara
- [ ] O site deve funcionar bem em mobile (responsivo, mobile-first)
- [ ] Contato via formulario de contato **NAO** faz parte do escopo (somente WhatsApp/ligacao)
- [ ] O portfolio de solucoes de telecom deve ser representado como um todo (nao apenas Verso Link 360)
- [ ] Internet Explorer nao e suportado
- [ ] Apenas idioma pt-BR — nao prever infraestrutura de internacionalizacao
- [ ] Acessibilidade nivel WCAG 2.1 AA

---

## 16. Nao-Requisitos (explicitamente FORA de escopo)

- [ ] Refatoracao do site atual (WordPress) — trata-se de um site novo do zero
- [ ] Area administrativa / CMS (site estatico)
- [ ] Integracao com WhatsApp Business API (bot automatico)
- [ ] Blog ou area de conteudo
- [ ] Area de vagas / "trabalhe conosco"
- [ ] Sistema de contas ou login no proprio site
- [ ] Suporte a multi-idioma (ingles, espanhol)
- [ ] Tracking de clicks em botoes como eventos de conversao
- [ ] Pagina dedicada de Politica de Privacidade (modal basta)
- [ ] Endereco fisico ou mapa na pagina de Contato

---

## 17. Critérios de Aceitaçao gerais

- [ ] As 6 paginas principais + pagina 404 estao implementadas conforme estrutura definida
- [ ] O design segue o Design System (cores, tipografia, direcao visual)
- [ ] A home prioriza B2B/empresarial com solucoes completas e planos PF no final
- [ ] Todos os CTAs de contato levam a WhatsApp (`https://wa.me/554933400085`) com mensagem generica pre-preenchida
- [ ] A Central do Assinante no header tem design visualmente distinto e redireciona corretamente para o sistema externo
- [ ] A Central do Assinante e 2ª Via do Boleto aparecem no footer
- [ ] O site e responsivo (mobile-first) com menu hamburguer no mobile
- [ ] O site transmite tecnologia, confianca e modernidade
- [ ] A pagina Sobre apresenta a historia institucional, missao/visao/valores e os fundadores
- [ ] As 9 solucoes de telecom estao representadas na pagina "Para Sua Empresa" com cards clicaveis
- [ ] A pagina "Para Voce" exibe 3 planos residenciais detalhados e seccao de telefonia fixa
- [ ] O case Klabin aparece na Home (resumo) e na pagina "Para Sua Empresa" (detalhado)
- [ ] Meta tags SEO, Open Graph, sitemap, robots e Schema.org estao implementados
- [ ] Google Analytics 4 esta instalado e configuravel via arquivo de configuracao
- [ ] Banner de cookie consent com link para politica de privacidade (modal) esta implementado
- [ ] Favicon esta configurado
- [ ] Acessibilidade WCAG 2.1 AA (contraste, alt text, teclado, ARIA, skip link)
- [ ] A pesquisa de referencia de mercado foi realizada e documentada pelo designer
- [ ] O site atende Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Nao ha formulario de contato em nenhuma pagina

---

## 18. Perguntas em aberto

**TODAS RESOLVIDAS** — as respostas foram incorporadas ao documento acima.

### Historico de decisoes
| # | Pergunta | Resposta |
|---|----------|----------|
| 1 | Biografias dos fundadores | Apenas historia institucional; layout deve reservar espaco para fotos (Andre e Renato) a serem adicionadas posteriormente |
| 2 | Planos residenciais | Confirmados: 500MB - R$119,90; 600MB - R$129,90; 800MB - R$179,90 |
| 3 | Logo vetorial | O designer devera criar a versao SVG da logo |
| 4 | Dominio | Confirmado: https://versonet.com.br |
| 5 | CTA da Home | "Solicite uma cotacao" (no lugar de "Diagnostico Gratuito") |
| 6 | Detalhe das solucoes B2B | Modal ou sub-pagina — criterio do Designer |
| 7 | Navegacao | Header com menu + Central do Assinante distinta + CTA WhatsApp; Footer com tudo |
| 8 | SEO | Meta tags por pagina + sitemap/robots auto + Schema.org |
| 9 | Analitica | GA4 + cookie consent LGPD + sem tracking de clicks |
| 10 | Conteudo atualizavel | Config centralizada (JSON/YAML) |
| 11 | Pagina 404 | Pagina personalizada com logo, mensagem amigavel e botao "Voltar para Home" |
| 12 | Favicon | Entregue pelo Designer |
| 13 | Politica de Privacidade | Modal via banner de cookies, nao pagina dedicada |
| 14 | WhatsApp | Mensagem generica pre-preenchida, link para 554933400085 |
| 15 | Idioma | Apenas pt-BR |
| 16 | Combos | Os planos B2C sao bundles de servicos (internet + roteadores + instalacao + suporte), nao produto separado |
| 17 | Assets | Fotos fundadores + logos clientes fornecidos pela Verso; demais imagens via stock gratuito |
| 18 | Case Klabin | Home (resumo) + Para Sua Empresa (detalhado, baseado no PDF) |
| 19 | Browser support | Chrome, Firefox, Safari, Edge (ultimas 2 versoes). IE nao suportado |
| 20 | Performance | Core Web Vitals como diretriz, lazy loading |
| 21 | Deploy | `astro build` → `dist/` → deploy manual no servidor proprio |
| 22 | Acessibilidade | WCAG 2.1 AA |
| 23 | Contato | Apenas informacoes de contato, sem formulario, sem mapa, sem endereco fisico |
