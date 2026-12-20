const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const output = path.join(__dirname, '../dist/alcamargos-portfolio/browser');

test('o build fornece entradas estáticas para o blog e os artigos publicados', () => {
  const shell = readFileSync(path.join(output, 'index.html'), 'utf8');
  const articles = JSON.parse(
    readFileSync(path.join(output, 'assets/content/articles.json'), 'utf8')
  );
  const routes = ['blog', ...articles.filter(({ published }) => published).map(({ slug }) => `blog/${slug}`)];

  assert.match(shell, /<base href="\/">/);
  for (const route of routes) {
    const index = path.join(output, route, 'index.html');
    assert.ok(existsSync(index), `Entrada estática ausente para /${route}`);
    assert.equal(readFileSync(index, 'utf8'), shell);
  }

  assert.equal(readFileSync(path.join(output, '404.html'), 'utf8'), shell);
  for (const { slug } of articles.filter(({ published }) => published)) {
    const markdownPath = path.join(output, 'assets/content/articles', `${slug}.md`);
    assert.ok(existsSync(markdownPath), `Arquivo Markdown ausente no build para /blog/${slug}`);
  }
  for (const { slug } of articles.filter(({ published }) => !published)) {
    assert.ok(!existsSync(path.join(output, 'blog', slug, 'index.html')));
  }
});
