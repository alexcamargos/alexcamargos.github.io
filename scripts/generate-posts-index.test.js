const { describe, it, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const {
  ARTICLES_DIR,
  OUTPUT_FILE,
  calculateReadingTime,
  validateFrontmatter,
  generateIndex
} = require('./generate-posts-index');

describe('generate-posts-index (characterization)', () => {
  let tempDir;

  afterEach(() => {
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      tempDir = undefined;
    }
  });

  it('aponta ARTICLES_DIR para articles/ na raiz e mantem OUTPUT_FILE em src/assets/content/articles.json', () => {
    assert.equal(ARTICLES_DIR, path.resolve(__dirname, '../articles'));
    assert.equal(OUTPUT_FILE, path.resolve(__dirname, '../src/assets/content/articles.json'));
  });

  it('calculateReadingTime ignora blocos cercados de codigo e aplica minimo de 1 minuto', () => {
    const codeOnly = '```js\n' + 'const x = 1; '.repeat(500) + '\n```';
    assert.equal(calculateReadingTime(codeOnly), 1);

    const prose = 'palavra '.repeat(401);
    assert.equal(calculateReadingTime(prose), 3);
  });

  it('validateFrontmatter lanca erro para campo obrigatorio ausente, tags invalida e date invalida', () => {
    assert.throws(
      () => validateFrontmatter({ description: 'd', date: '2026-11-01', published: true, tags: [] }, 'a.md'),
      /title/
    );
    assert.throws(
      () =>
        validateFrontmatter(
          { title: 't', description: 'd', date: '2026-11-01', published: true, tags: 'sql' },
          'a.md'
        ),
      /tags/
    );
    assert.throws(
      () =>
        validateFrontmatter(
          { title: 't', description: 'd', date: 'data-invalida', published: true, tags: ['sql'] },
          'a.md'
        ),
      /date/
    );
  });

  it('generateIndex le artigos de diretorio informado, ordena por data decrescente e preserva contentPath', () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'posts-index-char-'));
    const articlesDir = path.join(tempDir, 'articles');
    const outputFile = path.join(tempDir, 'out', 'articles.json');
    fs.mkdirSync(articlesDir, { recursive: true });

    fs.writeFileSync(
      path.join(articlesDir, 'artigo-antigo.md'),
      [
        '---',
        'title: "Artigo Antigo"',
        'description: "Descricao antiga"',
        'date: "2026-10-01"',
        'published: true',
        'tags: ["sql"]',
        '---',
        'Conteudo antigo.'
      ].join('\n'),
      'utf-8'
    );

    fs.writeFileSync(
      path.join(articlesDir, 'artigo-novo.md'),
      [
        '---',
        'title: "Artigo Novo"',
        'description: "Descricao nova"',
        'date: "2026-11-10"',
        'published: true',
        'featured: true',
        'tags: [" python ", "duckdb"]',
        '---',
        'Conteudo novo.'
      ].join('\n'),
      'utf-8'
    );

    fs.writeFileSync(path.join(articlesDir, 'nota-ignorada.txt'), 'nao e markdown', 'utf-8');

    generateIndex({ articlesDir, outputFile });

    const catalog = JSON.parse(fs.readFileSync(outputFile, 'utf-8'));
    assert.equal(catalog.length, 2);
    assert.equal(catalog[0].slug, 'artigo-novo');
    assert.equal(catalog[0].contentPath, 'assets/content/articles/artigo-novo.md');
    assert.equal(catalog[0].featured, true);
    assert.deepEqual(catalog[0].tags, ['python', 'duckdb']);
    assert.equal(catalog[0].canonical_url, 'https://alcamargos.com/blog/artigo-novo');
    assert.equal(catalog[1].slug, 'artigo-antigo');
    assert.equal(catalog[1].contentPath, 'assets/content/articles/artigo-antigo.md');
  });
});
