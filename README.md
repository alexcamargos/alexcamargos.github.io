# Alexsander Lopes Camargos | Portfolio V1

*A Data Science and Strategic Decision-Making portfolio built with modern software engineering practices.*

[![Angular](https://img.shields.io/badge/Angular-v21-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/alexcamargos/alexcamargos.github.io/deploy.yml?branch=master&style=for-the-badge&label=Deploy)](https://github.com/alexcamargos/alexcamargos.github.io/actions)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## About

This project is my professional showcase as a **Data Scientist** and **Economist** focused on transforming data into actionable insights and strategic business solutions.

The original goal was to create a platform that not only listed my work but also demonstrated my skills in modern front-end development, attention to design, and the ability to build a pleasant user experience; transforming a simple portfolio into a software project in its own right.

**What started as a static HTML/JS site has evolved into a modern Single Page Application (SPA)**, leveraging Angular's cutting-edge features to deliver a performant, scalable, and maintainable codebase.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-alcamargos.com-brightgreen?style=for-the-badge)](https://alcamargos.com)

## Tech Stack

| Category              | Technology                                                    |
|-----------------------|---------------------------------------------------------------|
| **Core Framework**    | Angular v21 (Standalone Components, Signals, Control Flow)    |
| **Language**          | TypeScript 5.9                                                |
| **Styling**           | TailwindCSS v3.4 (Dark Mode via `class` strategy)             |
| **Internationalization** | @ngx-translate (EN / PT-BR)                                |
| **Testing**           | Vitest, Cypress (E2E), Node Test Runner                       |
| **Build & Deploy**    | GitHub Actions + GitHub Pages                                 |

## Key Features

- **Static Editorial Blog** — AkitaOnRails-inspired layout with URL-synced featured highlights (`?featured=`), tabular index, Markdown, syntax highlighting (Prism.js), and LaTeX/KaTeX math formulas
- **Automated Dev.to Sync** — Idempotent sync pipeline consuming the Forem API with canonical URL preservation
- **GitHub Pages Static Entries** — `postbuild` script generates `blog/index.html`, per-article entries for published posts, and `404.html`, with automated post-deploy HTTP `200` verification
- **Accessibility** — Skip-link for keyboard navigation, focus restoration on mobile menu `Escape`, translated ARIA controls, and `lang="pt-BR"` marking on editorial article content
- **Optimized Performance** — Lazy Loading, responsive WebP hero portrait, and tree-shaking for fast load times
- **Persistent Dark/Light Mode** — Theme preference saved via defensive `localStorage` helpers with `color-scheme` and `theme-color` synchronization
- **Multi-language Support (i18n)** — Full English and Portuguese translations
- **Responsive & Mobile-First Design** — Seamless experience across all devices
- **Modern Angular Patterns** — Signals, `@if`/`@for` control flow, and `inject()`
- **Automated CI/CD** — One-push deployment to GitHub Pages

## Running Locally

### Prerequisites

- **Node.js** 24 LTS — [nodejs.org](https://nodejs.org/)
- **npm** 11 (included with Node.js 24)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/alexcamargos/alexcamargos.github.io.git

# Navigate to project directory
cd alexcamargos.github.io

# Install dependencies
npm install

# Start development server
npm start
```

Open your browser at `http://localhost:4200/` — the app will auto-reload on file changes.

### Build for Production

```bash
npm run build
```

Build artifacts are output to `./dist/alcamargos-portfolio/browser/`. The `prebuild` hook runs `scripts/generate-posts-index.js` to read `articles/*.md` and regenerate `src/assets/content/articles.json`, `angular.json` maps `articles/**/*.md` into `assets/content/articles`, and `postbuild` runs `scripts/generate-pages-entries.js` to generate static entries for `/blog`, published `/blog/<slug>` routes, and `404.html`.

### Testing & Verification

```bash
# SPA unit tests (Vitest)
npm test -- --watch=false

# Validate generated GitHub Pages entries (run after npm run build)
npm run test:pages

# Node.js characterization tests for content scripts
node --test scripts/sync-devto.test.js scripts/generate-posts-index.test.js

# Cypress E2E suite (with app served locally at http://localhost:4200)
npm run e2e:headless
```

## Project Structure

```
articles/                   # Authorial Markdown blog posts (mapped to assets/content/articles at build time)
src/
├── app/
│   ├── core/               # Core services, models, and singletons
│   │   ├── models/         # TypeScript interfaces and types
│   │   ├── services/       # Shared services (theme, blog, project)
│   │   └── utils/          # Date formatting and safe Web Storage helpers
│   │
│   ├── components/         # Reusable UI components (dumb/presentational)
│   │   ├── header/         # Top navigation bar
│   │   ├── footer/         # Site footer
│   │   └── project-card/   # Project showcase cards
│   │
│   └── pages/              # Route-level components (smart/container)
│       ├── home/           # Main landing page (home.ts, home.html, home.scss)
│       └── blog/           # Editorial blog pages (index, reader, blog-locale.ts)
│
├── assets/
│   ├── content/            # Generated articles.json catalog
│   ├── i18n/               # Translation files (en.json, pt.json)
│   └── images/             # Hero portrait (WebP variants + PNG) and About photos
│
└── styles.scss             # Global styles, Tailwind imports, CSS theme tokens, skip-link, and KaTeX display overflow

scripts/                    # Node.js content indexing, Pages entry generation, Dev.to sync, and tests
cypress/                    # E2E test suites (spec.cy.ts, blog.cy.ts, accessibility.cy.ts)
docs/                       # Living specifications, backlog, decisions, and manual QA checklist
angular.json                # Build configuration including Prism.js and KaTeX CSS/JS bundles
```

## Contact

I'm always looking to grow and connect with like-minded professionals. Feel free to reach out!

[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:alexcamargos@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alexcamargos/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/alexcamargos)

## Color Reference

| Color               | Hex                                                                |
|---------------------|:------------------------------------------------------------------:|
| Slate 950 (Dark Body / `theme-color`) | ![#020617](https://placehold.co/10x10/020617/020617.png) `#020617` |
| Dark Hero BG (`--bg-primary`) | ![#0b1120](https://placehold.co/10x10/0b1120/0b1120.png) `#0b1120` |
| Slate 900 (Primary) | ![#0f172a](https://placehold.co/10x10/0f172a/0f172a.png) `#0f172a` |
| Slate 800 (Surface) | ![#1e293b](https://placehold.co/10x10/1e293b/1e293b.png) `#1e293b` |
| Slate 400 (Muted)   | ![#94a3b8](https://placehold.co/10x10/94a3b8/94a3b8.png) `#94a3b8` |
| Slate 50 (Light BG) | ![#f8fafc](https://placehold.co/10x10/f8fafc/f8fafc.png) `#f8fafc` |
| Sky 700 (Accent)    | ![#0369a1](https://placehold.co/10x10/0369a1/0369a1.png) `#0369a1` |
| Sky 400 (Accent Lt) | ![#38bdf8](https://placehold.co/10x10/38bdf8/38bdf8.png) `#38bdf8` |
| Emerald 500 (Impact)| ![#10b981](https://placehold.co/10x10/10b981/10b981.png) `#10b981` |

## License

Copyright © 2022 - 2026 **Alexsander Lopes Camargos**

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ and ☕ by <a href="https://github.com/alexcamargos">Alexsander Camargos</a>
</p>
