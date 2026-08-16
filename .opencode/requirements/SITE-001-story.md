# SITE-001 · Verso Telecom — Website Institucional

## Metadados
- **Tipo**: Projeto / Website Institucional
- **Prioridade**: Alta
- **Dominio**: Site institucional + Comercial
- **Complexidade**: Média
- **Autor**: PO Agent
- **Data**: 2026-08-16
- **Status**: Rascunho (Revisado)

---

## 1. Contexto e Objetivo

A **Verso Telecom** (também operando como *verso NET* / *Versonet*) precisa de um novo website institucional do zero para refletir uma mudança estratégica de posicionamento.

**O Problema:**
O site atual (versonet.com.br) é WordPress + Elementor, com foco excessivo em pessoa física (residencial). A empresa hoje é especializada em **conectividade corporativa e gestão de redes**, com atuação nacional e clientes de grande porte. O site antigo não representa essa realidade.

**Objetivos do Novo Site:**
1.  **Reposicionar a marca** como empresa de conectividade corporativa de excelência.
2.  **Gerar leads B2B** (empresas e cooperativas) via CTAs de contato (WhatsApp).
3.  **Manter oferta B2C** (planos residenciais) de forma clara, mas secundaria.
4.  **Transmitir** tecnologia, confiança, escala nacional e estabilidade.

---

## 2. Atores

| Ator | Descrição |
|------|-----------|
| **Visitante B2B** | Representante de empresa/cooperativa buscando soluções de conectividade. |
| **Visitante B2C** | Pessoa física buscando internet residencial. |
| **Assinante Existente** | Cliente contratado que precisa acessar conta/boletos (redirecionado para sistema externo). |

---

## 3. Estrutura do Site e Conteúdos

O site é composto por **6 páginas principais + 404**. Todo o conteúdo é gerenciável via arquivo de configuração central (JSON/YAML).

### 3.1 Header (Global)
- **Logo**: Simbolo + "verso NET".
- **Menu Principal**: Home, Para Voce, Para Sua Empresa, Sobre, Contato.
- **Central do Assinante**: Link para sistema externo.
  - **Requisito do Cliente**: Deve ter **tratamento visual distinto** no menu (ex: botão, cor diferente) para fácil localização.
- **CTA WhatsApp**: Botão visível com ícone e texto ("Fale conosco").
- **Mobile**: Menu colapsável (hambúrguer).

### 3.2 Home (Página Inicial)
**Foco:** B2B. A experiência começa corporativa e termina residencial.

1.  **Hero Section**: Headline B2B, Subheadline, Botão CTA "Solicite uma cotação" (WhatsApp).
2.  **Diferenciais**: Exibir 6 pilares estratégicos (cards ou lista):
    - Canal único
    - Análise de viabilidade
    - Failover automático
    - Monitoramento ativo
    - Gestão técnica centralizada
    - Monitoramento proativo
3.  **Soluções**: Grid com 9 cards de telecomunicações (Ícone + Título + Descrição curta).
4.  **Verso Link 360**: Seção de destaque para o produto bandeira (arquitetura e benefícios).
5.  **Case Klabin**: Resumo do case (Logo + Texto curto + CTA "Ver mais").
6.  **Prova Social**: Logos de clientes (Klabin, Alfa, MAXSUL, ArcelorMittal, BB, etc.).
7.  **Planos Residenciais (Resumo)**: Seção secundaria no final da página (3 cards: Velocidade + Preço + CTA "Ver todos").

### 3.3 Para Sua Empresa (B2B)
**Foco:** Portfolio completo e credibilidade.

1.  **Hero**: Headline corporativa.
2.  **Verso Link 360**: Destaque do produto bandeira (repetir ou aprofundar).
3.  **Portfolio de Soluções**: Grid de 9 cards elegantes (Ícone + Título + Descrição).
    - Ao clicar em um card: Exibir detalhes completos da solução (Decisão de UX: Modal ou Sub-pagina a definir).
4.  **Case Klabin**: Detalhado (Desafio, Solução, Resultado) — baseado no PDF de referência.

### 3.4 Para Você (B2C)
**Foco:** Planos residenciais e telefonia.

1.  **Hero**: Headline voltada para residências.
2.  **Planos Residenciais**: 3 Cards detalhados:
    - **500 MB** — R$ 119,90/mes (até 1 roteador)
    - **600 MB** — R$ 129,90/mes (até 2 roteadores)
    - **800 MB** — R$ 179,90/mes (até 4 roteadores)
    - *Em todos*: Instalação gratuita + Suporte técnico.
3.  **Telefonia Fixa**: Seção com descrição e CTA de contato.

### 3.5 Sobre
**Foco:** Institucional e humano.

1.  **Hero**: Headline institucional.
2.  **História**: Texto institucional completo.
3.  **M.V.V.**: Missão, Visão e Valores (layout destacado).
4.  **Fundadores**: Espaço para fotos (Andre — Comercial, Renato — Área Técnica).
    - Exibir Nome e Área de atuação.
    - *Restrição*: Não exibir biografias individuais.

### 3.6 Contato
**Foco:** Canais diretos.

- Telefone / WhatsApp: (49) 3340-0085
- Email Comercial: comercial@verso.net.br
- Email Geral: contato@versonet.com.br
- Redes Sociais: Facebook, Instagram.
- **Restrição**: Sem formulário de contato. Sem endereço físico. Sem mapa.

### 3.7 Central do Assinante (Link Externo)
- Redireciona para: `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/`
- Link "2ª Via do Boleto" no footer redireciona para o mesmo local.

### 3.8 404
- Mensagem amigável.
- Logo da Verso.
- Botão "Voltar para Home".

### 3.9 Footer (Global)
- Logo + Slogan: *"Internet 100% do tempo: estabilidade que seu negocio merece"*
- Links Rápidos: Home, Para Voce, Para Sua Empresa, Sobre, Contato.
- Links Funcionais: Central do Assinante, 2ª Via do Boleto.
- Contato: Telefone, Emails, Redes Sociais.
- Copyright: Ano + Nome Empresa + CNPJ.
- Legal: Link "Politica de Privacidade" (abre modal).

### 3.10 Cookie Banner (LGPD)
- Aviso sobre cookies analíticos.
- Botão "Aceitar" (ativa rastreamento).
- Link "Politica de Privacidade" (abre modal).

---

## 4. Diretrizes de Marca (Solicitadas pelo Cliente)

### 4.1 Conceito
- **Ideia Central**: Dois elementos independentes que se encontram e formam uma unidade (conexão, convergência).
- **Valores a transmitir**: Conectividade, União, Tecnologia, Confiança, Modernidade, Proximidade.

### 4.2 Paleta de Cores
O cliente forneceu a paleta exata para uso no design:

| Cor | HEX | Uso Principal |
|-----|-----|---------------|
| **Verso Blue** | `#1450B8` | Cor primária, CTAs, destaques, logo "verso". |
| **Verso Cyan** | `#27A9D6` | Secundária, detalhes tecnológicos, gradiente. |
| **Navy** | `#071D49` | Fundos escuros, textos sobre fundo claro (se aplicável), header negativo. |
| **White** | `#FFFFFF` | Fundos claros, texto sobre fundo escuro. |

*Nota: O gradiente institucional é definido como `linear-gradient(135deg, #1450B8 0%, #27A9D6 100%)`.*

### 4.3 Tipografia
- **Fonte Solicitada**: Inter.
- **Logo**: Manter fonte original do logo (não recriar com Inter).

### 4.4 Logo
- Simbolo: Duas formas arredondadas sobrepostas (Azul + Ciano), lembrando um coração estilizado ou conexão.
- Texto: "verso" (minúsculas) + "NET" (maiúsculas).
- Versões: Positiva (fundo claro) e Negativa (fundo Navy).

---

## 5. Dados e Variáveis de Configuração

Todos os dados abaixo devem estar em um arquivo central para fácil atualização sem tocar no código:

- **whatsapp_number**: `554933400085`
- **whatsapp_message**: `Olá, gostaria de mais informações sobre os serviços Verso Telecom`
- **phone_display**: `(49) 3340-0085`
- **email_comercial**: `comercial@verso.net.br`
- **email_geral**: `contato@versonet.com.br`
- **central_url**: `https://sistema.versonet.com.br/accounts/central/login?next=/central/2via/`
- **facebook_url**: `https://facebook.com/versonet`
- **instagram_url**: `https://instagram.com/versointernet`
- **ga4_id**: `[A definir]`
- **cnpj**: `[A definir]`

### Dados dos Planos Residenciais
| Velocidade | Preço | Roteadores |
|------------|-------|------------|
| 500 MB | R$ 119,90/mes | Até 1 |
| 600 MB | R$ 129,90/mes | Até 2 |
| 800 MB | R$ 179,90/mes | Até 4 |

---

## 6. Regras e Restrições

1.  **Canais de Contato**: Exclusivamente WhatsApp (link `https://wa.me/...`) e Telefone. **Não implementar formulários de contato.**
2.  **Sem Endereco**: Não exibir endereço físico nem mapas no site.
3.  **Foco B2B**: A Home deve priorizar o público corporativo. O B2C aparece apenas na seção final da Home.
4.  **Idioma**: Apenas Português do Brasil (pt-BR). Sem suporte a i18n.
5.  **Responsividade**: Site deve funcionar perfeitamente em Mobile e Desktop (Mobile-first).
6.  **Performance**: Otimização para Core Web Vitals (LCP < 2.5s, CLS < 0.1).
7.  **Browsers**: Suporte para Chrome, Firefox, Safari, Edge (últimas 2 versões). IE não suportado.
8.  **SEO**: Meta tags (Title, Description) e Open Graph em todas as páginas. Sitemap e Robots.txt gerados automaticamente.
9.  **Privacidade**: Banner de Cookies + Modal de Política de Privacidade (não pagina dedicada).
10. **Acessibilidade**: Seguir boas práticas de acessibilidade web.

---

## 7. Assets e Mídia

| Ativo | Fonte | Observação |
|-------|-------|------------|
| **Logo Vetorial** | Verso Telecom | Criar versão SVG a partir do arquivo existente. |
| **Favicon** | Designer/Dev | Derivado do simbolo da marca. |
| **Fotos Fundadores** | Verso Telecom | Andre e Renato (fornecidos pelo cliente). |
| **Logos Clientes** | Verso Telecom | Klabin, Alfa, MAXSUL, etc. (fornecidos). |
| **Imagens de Apoio** | Stock / Designer | Hero da home, ilustrações de soluções (uso de banco de imagens gratuito ou IA). |
