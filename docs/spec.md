# Especificação do Sistema — alcamargos-portfolio

## 1. Visão Geral e Mapa de Escopo
- **Stack detectada:** Angular 21.1 + TypeScript 5.9 + Tailwind CSS 3.4 + `@ngx-translate/core` + `ngx-markdown` (KaTeX/Prism.js) + Vitest 4 + Cypress 15 + scripts Node.js (`gray-matter`).
- **Modo de onboarding:** `completo` (31 arquivos de produção, ~1.871 linhas reais; `.angular/cache` desconsiderado por ser cache de build).
- **Escopo ativo nesta fase:** SPA completa (`src/app/`) e automações de conteúdo (`scripts/generate-posts-index.js`, `scripts/sync-devto.js`).
- **Fora do escopo atual (mapeado apenas em alto nível):** Arquivos de conteúdo editorial (`src/assets/content/articles/*.md`) e checklist manual legado (`docs/MANUAL_QA_CHECKLIST.md`).

## 2. Arquitetura e Fluxos Principais
- **Entrypoints:** `src/main.ts:1-7`, `src/index.html:1-31`, `src/app/app.ts:9-36`, `src/app/app.routes.ts:4-15`, `scripts/generate-posts-index.js:51-117`, `scripts/sync-devto.js:143-199`.
- **Fluxo ponta a ponta (Portfólio):** `src/main.ts:6` -> `App` (`src/app/app.ts:15-36`, inicializa i18n) -> `HeaderComponent` / `RouterOutlet` / `FooterComponent` -> `HomeComponent` (`src/app/pages/home/home.ts:15-179`) consome `ProjectService.getProjects()` (`src/app/core/services/project.ts:12-79`) e renderiza `ProjectCardComponent`.
- **Fluxo ponta a ponta (Blog e Conteúdo):** `scripts/generate-posts-index.js:51-115` lê `src/assets/content/articles/*.md`, valida frontmatter e grava `src/assets/content/articles.json` -> `BlogService` (`src/app/core/services/blog.service.ts:28-65`) carrega catálogo via HTTP e expõe sinais `publishedArticles` e `featuredArticles` -> `BlogComponent` (`src/app/pages/blog/blog.ts:20-31`) renderiza `FeaturedSectionComponent` e `PostListRowComponent` -> `PostDetailComponent` (`src/app/pages/blog/post-detail/post-detail.ts:17-80`) carrega o `.md`, remove o frontmatter e renderiza via `ngx-markdown` com KaTeX e line numbers.
- **Fluxo de publicação externa:** `.github/workflows/deploy.yml:56-75` executa `scripts/sync-devto.js:143-195` em pushes na `main`/`master` quando `DEVTO_API_KEY` está definida, atualizando `devto_id` no frontmatter local e regenerando `articles.json`.

## 3. Contratos Extraídos (Comportamento Atual)

### 3.1 Bootstrap, Roteamento, i18n e Tema
- **[MEDIA]** A aplicação define três rotas principais (`/`, `/blog` lazy, `/blog/:slug` lazy) com fallback `**` redirecionando para `''`, vinculação de parâmetros por `withComponentInputBinding()` e restauração de scroll/âncoras — Evidência: `src/app/app.routes.ts:4-15`, `src/app/app.config.ts:17-27`.
- **[MEDIA]** Os dicionários de tradução são carregados via HTTP de `./assets/i18n/{lang}.json` com idioma padrão `'en'` e suporte a `['en', 'pt']` — Evidência: `src/app/app.config.ts:32-47`, `src/app/app.ts:21-22`.
- **[ALTA]** `App` lê e persiste a chave `lang` via `safeGetStorageItem`/`safeSetStorageItem`, sincroniza `document.documentElement.lang` e aplica fallback `'en'` quando `localStorage` está indisponível — Evidência: `src/app/app.ts:24-35`, `src/app/core/utils/safe-storage.ts:27-59` | Teste: `src/app/app.spec.ts:14-34`, `src/app/core/utils/safe-storage.spec.ts:4-37`.
- **[ALTA]** `ThemeService` inicializa `darkModeSignal` a partir de `safeGetStorageItem('theme')` ou `prefers-color-scheme: dark`, aplica a classe `dark` em `document.documentElement` e persiste `'dark'`/`'light'` via `safeSetStorageItem` sem falhar quando `localStorage` está indisponível — Evidência: `src/app/core/services/theme.ts:8-35`, `src/app/core/utils/safe-storage.ts:27-59` | Teste: `src/app/core/services/theme.spec.ts:13-31`.
- **[ALTA]** `HeaderComponent` controla menu mobile (`toggleMobileMenu`, `closeMobileMenu`, fechamento por tecla `Escape`), troca de idioma e alternância de tema — Evidência: `src/app/components/header/header.ts:14-51` | Teste: `src/app/components/header/header.spec.ts:21-47`.
- **[ALTA]** A marca usa uma versão curta abaixo de 384 px para manter o menu visível. Os seletores de idioma têm alvos de pelo menos 24 × 24 px.
- **[ALTA]** `FooterComponent` exibe o ano corrente via signal `currentYear` — Evidência: `src/app/components/footer/footer.ts:11-13`.

### 3.2 Portfólio (Home e Projetos)
- **[ALTA]** `ProjectService.getProjects()` retorna 6 projetos estáticos com chaves de tradução `PROJECTS.P1..P6`, stack técnica e links GitHub/PyPI — Evidência: `src/app/core/services/project.ts:12-79` | Teste: `src/app/core/services/project.spec.ts:17-21`.
- **[ALTA]** `HomeComponent` expõe listas de `skills` (5 categorias) e `education` (5 formações) e consome `ProjectService` via `toSignal`. Os testes em `src/app/pages/home/home.spec.ts` cobrem a criação do componente e as duas listas.
- **[ALTA]** Em paisagem a partir de 1024 px, o retrato encosta nas bordas esquerda e inferior do hero e carrega com prioridade alta. A seção Sobre mostra a biografia. Em retrato ou abaixo de 1024 px, o hero exibe o título, o subtítulo e as ações. Sobre carrega sob demanda o WebP derivado de `src/assets/images/sobre.png`, com o PNG como alternativa. A foto fica à direita da biografia a partir de 768 px e abaixo do texto em telas menores.
- **[ALTA]** O hero usa um único `h1`, com a primeira linha em peso 300 e a segunda em 800. O título, a descrição profissional e os CTAs seguem o idioma ativo. O CTA primário leva a `#projects` e o secundário baixa a versão do currículo em PDF correspondente ao idioma. Os tokens semânticos do hero acompanham o tema ativo. Os testes em `cypress/e2e/spec.cy.ts` cobrem o conteúdo, as ações e o retrato em desktop e mobile.
- **[ALTA]** `ProjectCardComponent` exige `input.required<Project>()` e renderiza título, descrição, impacto de negócio e tags traduzidas — Evidência: `src/app/components/project-card/project-card.ts:12-14`.

### 3.3 Módulo de Blog e Formatação de Datas
- **[ALTA]** `BlogService.loadArticles()` realiza cache em memória (se `articles().length > 0`, retorna `of(articles)`), requisita `assets/content/articles.json`, atualiza `isLoading`/`error` e calcula `publishedArticles` (`published === true`) e `featuredArticles` (`published && featured`) — Evidência: `src/app/core/services/blog.service.ts:16-49` | Teste: `src/app/core/services/blog.service.spec.ts:77-102`.
- **[ALTA]** `BlogService.getArticleBySlug()` busca no catálogo carregado e `getArticleContent()` busca `assets/content/articles/${slug}.md` como texto puro — Evidência: `src/app/core/services/blog.service.ts:55-65` | Teste: `src/app/core/services/blog.service.spec.ts:104-124`.
- **[ALTA]** `BlogComponent` carrega o catálogo ao entrar na página e alimenta a seção de destaques e a lista de artigos. Em caso de falha, o Blog exibe uma mensagem no idioma ativo e oferece uma nova tentativa.
- **[ALTA]** `FeaturedSectionComponent` pagina artigos em blocos de três e calcula se há páginas anterior e seguinte. O contador anuncia a faixa e o total no idioma ativo. Quando a página contém um único artigo, o contador mostra apenas a posição dele e o total.
- **[ALTA]** `PostDetailComponent` remove o bloco YAML frontmatter (`/^---[\s\S]*?---\s*/`), renderiza Markdown com KaTeX e numeração de linhas e sinaliza `notFound` quando o slug não existe — Evidência: `src/app/pages/blog/post-detail/post-detail.ts:28-75` | Teste: `src/app/pages/blog/post-detail/post-detail.spec.ts:73-91`.
- **[BAIXA]** `PostDetailComponent.loadPost()` busca em todos os itens retornados por `loadArticles()` (sem filtrar `published: true`) e executa apenas em `ngOnInit()` (sem reagir a troca de `slug` na mesma instância) — Evidência: `src/app/pages/blog/post-detail/post-detail.ts:33-57`.
- **[ALTA]** Os rótulos do Blog seguem os dicionários em português e inglês. `BlogLocale` acompanha o idioma ativo e seleciona `pt-BR` ou `en-US` para as datas da listagem, dos destaques e dos artigos.
- **[ALTA]** Nos artigos, o KaTeX renderiza fórmulas em linha e em bloco. Fórmulas largas têm rolagem horizontal própria e recebem foco pelo teclado quando extrapolam a largura disponível.
- **[ALTA]** `formatArticleDate` e `formatShortArticleDate` formatam datas ISO `YYYY-MM-DD` em UTC (padrão `'pt-BR'`), retornam `''` para entrada vazia e devolvem a string original em caso de formato inválido — Evidência: `src/app/core/utils/date-formatter.ts:10-42` | Teste: `src/app/core/utils/date-formatter.spec.ts:4-39`.

### 3.4 Scripts de Indexação e Sincronização (Node.js)
- **[MEDIA]** `scripts/generate-posts-index.js` valida campos obrigatórios (`title`, `description`, `date`, `published`, `tags` array, `date` válida), calcula `readingTime` (200 palavras/min, mínimo 1, ignorando blocos de código), ordena em ordem cronológica decrescente e gera `src/assets/content/articles.json`; executa `generateIndex()` diretamente no top-level (barreira para importação em testes) — Evidência: `scripts/generate-posts-index.js:22-117`.
- **[ALTA]** `scripts/sync-devto.js` sanitiza tags para alfanumérico minúsculo (máximo 4 tags), força `canonical_url` para `https://alcamargos.com/blog/<slug>`, envia artigos novos via `POST` (incluindo `published: false` como rascunho) gravando `devto_id` e `canonical_url` no frontmatter local, e atualiza artigos existentes com `devto_id` via `PUT` sem reescrever o arquivo local — Evidência: `scripts/sync-devto.js:32-138` | Teste: `scripts/sync-devto.test.js:20-105`.
- **[MEDIA]** `scripts/sync-devto.js` trata rate limit HTTP `429` via `retry-after` (até 3 tentativas), falha de rede com espera de 2 s e encerra com `exit 0` sem erro quando `DEVTO_API_KEY` não está configurada — Evidência: `scripts/sync-devto.js:47-67`, `scripts/sync-devto.js:144-149`.

## 4. Lacunas e Ambiguidades
| ID | Módulo | Evidência | Pergunta / Risco | Status |
| :--- | :--- | :--- | :--- | :--- |
| LAC-01 | `App` / `ThemeService` / `HeaderComponent` | `src/app/core/utils/safe-storage.ts:27-59` | Acesso direto a `localStorage` quebrava testes sob Node v26+ e contextos restritos. Resolvido com `safeGetStorageItem`/`safeSetStorageItem` (44/44 testes passando). | Resolvida |
| LAC-02 | `PostDetailComponent` | `src/app/pages/blog/post-detail/post-detail.ts:33-57` | Rota `/blog/:slug` permite abrir artigos com `published: false` e não recarrega se `slug` mudar na mesma instância. Decisão confirmada: tratar como bug e bloquear rascunhos com `notFound`. | Resolvida (planejada em `docs/tasks.md`) |
| LAC-03 | Módulo de Blog (`i18n`) | `src/app/pages/blog/blog-locale.ts`, `src/assets/i18n` | Rótulos e datas do Blog acompanham o idioma ativo. A troca de idioma é coberta em `cypress/e2e/blog.cy.ts`. | Resolvida |
| LAC-04 | `scripts/sync-devto.js` | `scripts/sync-devto.js:79-89` | `sync-devto.js` força `canonical_url` para `alcamargos.com/blog/<slug>` e sincroniza `published: false` como draft no Dev.to. Decisão confirmada: comportamento intencional, congelado como contrato e coberto por caracterização. | Resolvida |
| LAC-05 | `scripts/generate-posts-index.js` | `scripts/generate-posts-index.js:117` | Script chama `generateIndex()` diretamente no top-level, impedindo testes unitários isolados sem efeitos colaterais no repositório. | Aberta |
