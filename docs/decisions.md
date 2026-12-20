# Histórico de Decisões — alcamargos-portfolio

### 2026-12-09 — Estratégia de Onboarding SDD (Modo Completo)
- **Contexto:** Projeto legado sem especificação executável prévia (`AGENTS.md`, `docs/spec.md`, `docs/tasks.md`, `docs/decisions.md`). O inventário automático sugeriu modo `incremental` por incluir `.angular/cache` (106 mil linhas de cache de build), mas o código real soma 31 arquivos de produção (~1.871 linhas).
- **Decisão:** Adotar onboarding **completo** cobrindo toda a SPA Angular (`src/`) e os scripts Node (`scripts/generate-posts-index.js` e `scripts/sync-devto.js`), congelando o comportamento atual com testes de caracterização antes de qualquer alteração de produção.
- **Alternativas descartadas:** Modo incremental (*Strangler Fig*) — desnecessário dado o volume real reduzido e coeso do repositório; reescrita direta sem rede de testes (risco de regressão silenciosa).
- **Consequência:** Todos os módulos estão mapeados com rastreabilidade `arquivo:linha` em `docs/spec.md`, e as barreiras descobertas (`LAC-01` e `LAC-05`) lideram o backlog de estabilização em `docs/tasks.md`.

### 2026-12-09 — Bloqueio de Artigos Não Publicados em `/blog/:slug` (`LAC-02`)
- **Contexto:** `BlogComponent` exibe apenas `publishedArticles` (`published: true`), mas `PostDetailComponent` busca em todo o catálogo `articles.json`, permitindo acesso direto por URL a artigos com `published: false`.
- **Decisão:** Classificar o acesso direto a `published: false` como bug a ser corrigido na `sdd-pipeline`, retornando o estado `notFound` na rota `/blog/:slug`.
- **Alternativas descartadas:** Manter acesso direto como pré-visualização oculta (risco de exposição acidental de rascunhos indexados em `articles.json`).
- **Consequência:** Comportamento atual permanece documentado sem edição durante o onboarding e será corrigido em fatia vertical dedicada com TDD.

### 2026-12-09 — Módulo de Blog Bilíngue (`LAC-03`)
- **Contexto:** A SPA possui seletor global `EN`/`PT` (`@ngx-translate/core`), mas o módulo de Blog contém strings fixas em português e formatação de datas fixa em `pt-BR`.
- **Decisão:** Especificar o módulo de Blog como bilíngue (`pt`/`en`), acompanhando o idioma ativo no cabeçalho global, e planejar a internacionalização das strings e datas fixas em fatia futura.
- **Alternativas descartadas:** Manter o Blog editorialmente restrito a `pt-BR` (quebra de consistência visual/idiomática ao alternar para `EN`).
- **Consequência:** As traduções faltantes em `pt.json`/`en.json` e o repasse de locale ao `date-formatter.ts` ficam registrados como fatia de evolução em `docs/tasks.md`.

### 2026-12-09 — Contrato de Sincronização com Dev.to (`LAC-04`)
- **Contexto:** `scripts/sync-devto.js` sobrescreve `canonical_url` para `https://alcamargos.com/blog/<slug>` (mesmo havendo `canonical_url` no frontmatter) e sincroniza artigos com `published: false` como rascunhos no Dev.to.
- **Decisão:** Congelar esse comportamento como contrato intencional, mantendo o repositório Git como fonte única de verdade e permitindo revisão de rascunhos no Dev.to antes da publicação.
- **Alternativas descartadas:** Pular artigos `published: false` ou respeitar URLs canônicas externas no sync do Dev.to.
- **Consequência:** Comportamento caracterizado e travado em `scripts/sync-devto.test.js`.

### 2026-12-09 — Abstração Defensiva de Web Storage (`LAC-01`)
- **Contexto:** `App` e `ThemeService` acessavam `localStorage.getItem`/`setItem` diretamente, quebrando 8 testes unitários sob Node v26+ (Vitest/jsdom sem `--localstorage-file`) e expondo a SPA a exceções em navegadores com storage restrito.
- **Decisão:** Centralizar leitura e escrita em `src/app/core/utils/safe-storage.ts` (`safeGetStorageItem` e `safeSetStorageItem`), retornando `null`/`false` quando o storage está ausente, incompleto ou lança erro.
- **Alternativas descartadas:** Injetar mock global de `localStorage` apenas no setup de testes (mascararia o risco real em produção/SSR).
- **Consequência:** Suíte SPA estabilizada em 44/44 testes passando (`exit 0`) tanto em Node 20 quanto em Node 26+, e proteção nativa em produção.

### 2026-12-12 — Hero Editorial e Retrato Único por Layout
- **Contexto:** O hero legado simulava uma janela de IDE com animação de digitação em Python e concorria visualmente com a seção Sobre, além de apontar o CTA de currículo para fora do destino web atual.
- **Decisão:** Substituir o hero por uma composição editorial com `h1` em dois pesos (`300`/`800`), retrato responsivo em WebP (`hero-portrait-560.webp` e `hero-portrait-832.webp`, com fallback `hero-portrait.png`) encostado às bordas esquerda e inferior em paisagem `>= 1024px`, e exibição exclusiva da foto `sobre.webp`/`sobre.png` na seção Sobre em modo retrato ou abaixo de `1024px`. Direcionar o CTA secundário para `https://alcamargos.com/curriculo/`.
- **Alternativas descartadas:** Manter a simulação de IDE ou renderizar dois retratos simultâneos em desktop (redundância visual e peso adicional de carregamento).
- **Consequência:** Apenas um retrato é exibido por layout, a ação primária permanece acima da dobra nos viewports validados em `cypress/e2e/spec.cy.ts` e o carregamento do retrato do hero usa `fetchpriority="high"` e `loading="eager"`.

### 2026-12-14 — Entradas Estáticas para o GitHub Pages e Pipeline sob Node 24
- **Contexto:** Em hospedagem estática no GitHub Pages, o acesso direto a `/blog` ou `/blog/<slug>` depende de entradas HTML correspondentes; além disso, o pipeline precisava operar sob Node.js 24 com verificação automática de segurança e rotas publicadas.
- **Decisão:** Executar `scripts/generate-pages-entries.js` no `postbuild` para gerar `blog/index.html`, `blog/<slug>/index.html` (somente para artigos com `published: true`) e `404.html`, validar o artefato com `npm run test:pages` (`scripts/verify-pages-output.test.js`), atualizar `.github/workflows/deploy.yml` para Node.js 24 com `npm audit` (bloqueando vulnerabilidades altas/críticas em produção e críticas no total) e checar HTTP `200` no blog e em cada artigo publicado após o deploy.
- **Alternativas descartadas:** Depender exclusivamente do fallback `404.html` para rotas publicadas (retornaria status HTTP `404` em acessos diretos e indexadores).
- **Consequência:** Rotas publicadas do blog passam a responder HTTP `200` diretamente no GitHub Pages, enquanto rascunhos não ganham entrada estática no artefato.

### 2026-12-14 — Navegação Acessível, Paginação de Destaques na URL e Tema do Navegador
- **Contexto:** A auditoria de acessibilidade e experiência apontou ausência de atalho para o conteúdo principal, perda de foco ao fechar o menu móvel com `Escape`, controles sem tradução/estado ARIA, paginação de destaques apenas em memória, falta de marcação `lang="pt-BR"` nos textos editoriais dos artigos e `theme-color` estática.
- **Decisão:** Adicionar `skip-link` focado no primeiro `Tab`, restaurar o foco ao botão do menu ao pressionar `Escape`, traduzir os controles de navegação com `aria-pressed`/`aria-expanded`, sincronizar a paginação de destaques via query param `?featured=` (mantendo URL limpa na página 1 e foco no botão ao atingir o limite), marcar título/resumo/corpo dos artigos com `lang="pt-BR"`, definir títulos de aba por rota e sincronizar `meta[name="theme-color"]` e `color-scheme` com o tema ativo.
- **Alternativas descartadas:** Manter paginação de destaques em estado local (impossibilita compartilhamento de link e uso do histórico do navegador).
- **Consequência:** Fluxos de teclado, histórico e idioma editorial passam a ser cobertos por `cypress/e2e/accessibility.cy.ts`, `header.spec.ts` e `theme.spec.ts`.
