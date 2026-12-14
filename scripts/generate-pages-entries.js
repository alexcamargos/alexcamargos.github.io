const { copyFileSync, mkdirSync, readFileSync } = require('node:fs');
const path = require('node:path');

const output = path.join(__dirname, '../dist/alcamargos-portfolio/browser');
const shell = path.join(output, 'index.html');
const articles = JSON.parse(readFileSync(path.join(output, 'assets/content/articles.json'), 'utf8'));
const blog = path.join(output, 'blog');
const routes = [blog];

for (const { slug, published } of articles) {
  if (published !== true) continue;

  if (typeof slug !== 'string' || !slug || /[/\\]/.test(slug) ||
      ['.', '..', 'index.html'].includes(slug.toLowerCase())) {
    throw new Error(`Slug inválido para gerar a entrada do GitHub Pages: ${slug}`);
  }
  routes.push(path.join(blog, slug));
}

for (const route of routes) {
  mkdirSync(route, { recursive: true });
  copyFileSync(shell, path.join(route, 'index.html'));
}

copyFileSync(shell, path.join(output, '404.html'));
