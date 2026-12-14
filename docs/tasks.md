# Plano de Fatias Verticais — alcamargos-portfolio

## Estabilização e Rede de Segurança
- [x] Resolver `LAC-01`: tornar o acesso a `localStorage` defensivo em `App` e `ThemeService` (ou configurar storage mock no setup de testes Vitest) para que `npm run test -- --watch=false` passe 100% (`39/39`) sob Node 20 e Node 26+
- [ ] Resolver `LAC-05`: proteger a execução top-level em `scripts/generate-posts-index.js` com `if (require.main === module)` e adicionar testes de caracterização em `scripts/generate-posts-index.test.js` cobrindo validação de frontmatter, cálculo de `readingTime`, ordenação e geração de `articles.json`
- [ ] Expandir testes de caracterização em `scripts/sync-devto.test.js` cobrindo `fetchWithRetry` (HTTP 429 com `retry-after`, retry de rede e falha persistente) e comportamento de `main()` sem `DEVTO_API_KEY`

## Evolução / Refatoração Guiada por Spec
- [x] Gerar entradas estáticas para o blog e os artigos publicados no GitHub Pages. O CI verifica o artefato com `npm run test:pages` após o build.
- [x] Atualizar o deploy do GitHub Pages, preservar a verificação do artefato e automatizar a conferência do acesso direto ao blog após a publicação.
- [x] Corrigir as vulnerabilidades críticas do CI e altas das dependências de produção, com verificação no workflow.
- [ ] Ativar **Enforce HTTPS** em **Settings → Pages** e conferir a restrição à `master` no ambiente `github-pages`.
- [x] Adicionar o atalho de teclado, preservar o foco no menu e nos destaques, traduzir os controles e corrigir idioma editorial e contraste.
- [x] Servir o retrato do hero em dois tamanhos WebP, sincronizar o tema do navegador e limitar as transições dos cartões às propriedades que mudam.
- [x] Refatorar o hero da Home com retrato, tipografia editorial, textos em PT/EN e CTAs acessíveis nos dois temas.
- [x] Reenquadrar o retrato no hero de telas largas em paisagem e movê-lo para Sobre em retrato ou abaixo de 1024 px.
- [x] Exibir um retrato por layout. Com foto no hero, Sobre mostra a biografia. Nos demais casos, Sobre exibe `sobre.png`.
- [x] Corrigir os achados da validação visual no cabeçalho, na Home e no Blog.
- [x] Abrir o currículo web pelo CTA do hero em PT e EN.
- [ ] Resolver `LAC-02`: filtrar `published: true` em `PostDetailComponent` (retornando `notFound` para rascunhos em `/blog/:slug`) e reagir a mudanças do signal `slug` via `effect()`, com testes unitários cobrindo rascunho e navegação entre slugs
- [x] Resolver `LAC-03`: internacionalizar textos fixos do módulo de Blog (`artigo`/`artigos`, `Curadoria`, `min de leitura`, `Sincronizado via Dev.to`, `URL Canônica`, contador `start–end de total`) em `pt.json`/`en.json` e propagar o locale ativo do `TranslateService` para `formatArticleDate`/`formatShortArticleDate`
- [ ] Adicionar script determinístico de lint/verificação de formatação em `package.json` e integrá-lo ao portão `VERIFY` em `AGENTS.md` e `.github/workflows/deploy.yml`
