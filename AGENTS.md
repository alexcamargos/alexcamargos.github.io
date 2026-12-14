# AGENTS.md — alcamargos-portfolio

## Stack e Arquitetura Real
- **Frontend / SPA:** Angular 21.2 (standalone components, signals, `OnPush`), TypeScript 5.9, Tailwind CSS 3.4 (`darkMode: 'class'`, `@tailwindcss/typography`), `@ngx-translate/core` v17, `ngx-markdown` v21 + KaTeX + Prism.js.
- **Automação e Conteúdo (Node.js CommonJS):** `scripts/generate-posts-index.js` (`gray-matter`, gera `src/assets/content/articles.json`) e `scripts/sync-devto.js` (sincronização com API Forem/Dev.to).
- **Testes:** Vitest 4 via `@angular/build:unit-test` (`ng test`), `node --test` para scripts Node, Cypress 15 para E2E (`cypress/e2e/`).
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) com Node.js 24 e deploy a partir da `master`. O `postbuild` gera as entradas estáticas para o blog e o fallback `404.html`.
- **Entrypoints:** `src/main.ts`, `src/index.html`, `src/app/app.ts`, `src/app/app.routes.ts`, `scripts/generate-posts-index.js`, `scripts/sync-devto.js`.

## Comandos Determinísticos Verificados (Ordem da Fase 5 `VERIFY`)
| Portão | Comando | Status Atual |
| :--- | :--- | :--- |
| Build / Sintaxe | `npm run build` | Passando sob Node.js 24. Gera o índice e as entradas estáticas. |
| Artefato do Pages | `npm run test:pages` | Passando após o build. |
| Tipos | `npx tsc --noEmit` | Passando (`exit 0`) |
| Lint / Format | N/A (apenas Prettier configurado em `package.json`, sem script de lint) | Pendente |
| Testes Unitários (SPA) | `npm run test -- --watch=false` | Passando (45/45 em 14 arquivos sob Node.js 24). |
| Testes de Caracterização (Utils) | `npx ng test --watch=false --include=src/app/core/utils/date-formatter.spec.ts` | Passando (`exit 0`, 7/7) |
| Testes de Caracterização (Scripts) | `node --test scripts/sync-devto.test.js` | Passando (`exit 0`, 3/3) |
| Testes E2E (Cypress) | `npm run e2e:headless` | Passando (56/56 no Chrome com o build de produção servido localmente). |

- **Limiar de cobertura alvo (novas fatias SDD):** ≥ 80% na fatia implementada.

## Zonas Frágeis do Legado
- `scripts/generate-posts-index.js`: executa `generateIndex()` diretamente no top-level (`linha 117`), escrevendo em `src/assets/content/articles.json` ao importar o módulo. **Regra:** não editar regras de validação/indexação sem antes isolar `require.main === module` e criar testes de caracterização.
- `src/app/pages/blog/post-detail/post-detail.ts`: carrega artigo apenas em `ngOnInit` (não reage a troca de `:slug` na mesma instância) e não filtra `published: false`. **Regra:** corrigir em fatia dedicada com teste unitário.
- `src/app/pages/blog/` e `src/app/core/utils/date-formatter.ts`: strings editoriais e locale de data fixos em `pt-BR`. **Regra:** atualizar em conjunto com `src/assets/i18n/pt.json` e `src/assets/i18n/en.json`.

## Regras Preventivas
- Acessar `localStorage` exclusivamente via `safeGetStorageItem`/`safeSetStorageItem` (`src/app/core/utils/safe-storage.ts`), nunca diretamente, para garantir compatibilidade com Node 25+/26+, SSR e navegadores com storage restrito.
- Seguir fatias verticais em `docs/tasks.md` usando a `sdd-pipeline`.
- Não alterar comportamento observado sem atualizar `docs/spec.md` e validar testes de caracterização.
- Nunca versionar `dist/`, `.angular/` ou artefatos temporários; manter `src/assets/content/articles.json` sincronizado via `npm run posts:index` quando artigos `.md` mudarem.
- Executar `npm run test:pages` antes do upload do artefato. O job de verificação confirma HTTP `200` no blog e nos artigos do artefato após o deploy.
- Commits atômicos em Conventional Commits (pt-BR); nunca executar `git push` automaticamente sem solicitação explícita.
