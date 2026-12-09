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
