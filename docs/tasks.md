# Plano de Fatias Verticais — alcamargos-portfolio

## Estabilização e Rede de Segurança
- [x] Resolver `LAC-01`: tornar o acesso a `localStorage` defensivo em `App` e `ThemeService` (ou configurar storage mock no setup de testes Vitest) para que `npm run test -- --watch=false` passe 100% (`39/39`) sob Node 20 e Node 26+
- [ ] Resolver `LAC-05`: proteger a execução top-level em `scripts/generate-posts-index.js` com `if (require.main === module)` e adicionar testes de caracterização em `scripts/generate-posts-index.test.js` cobrindo validação de frontmatter, cálculo de `readingTime`, ordenação e geração de `articles.json`
- [ ] Expandir testes de caracterização em `scripts/sync-devto.test.js` cobrindo `fetchWithRetry` (HTTP 429 com `retry-after`, retry de rede e falha persistente) e comportamento de `main()` sem `DEVTO_API_KEY`

## Evolução / Refatoração Guiada por Spec
- [ ] Resolver `LAC-02`: filtrar `published: true` em `PostDetailComponent` (retornando `notFound` para rascunhos em `/blog/:slug`) e reagir a mudanças do signal `slug` via `effect()`, com testes unitários cobrindo rascunho e navegação entre slugs
- [ ] Resolver `LAC-03`: internacionalizar textos fixos do módulo de Blog (`artigo`/`artigos`, `Curadoria`, `min de leitura`, `Sincronizado via Dev.to`, `URL Canônica`, contador `start–end de total`) em `pt.json`/`en.json` e propagar o locale ativo do `TranslateService` para `formatArticleDate`/`formatShortArticleDate`
- [ ] Adicionar script determinístico de lint/verificação de formatação em `package.json` e integrá-lo ao portão `VERIFY` em `AGENTS.md` e `.github/workflows/deploy.yml`
