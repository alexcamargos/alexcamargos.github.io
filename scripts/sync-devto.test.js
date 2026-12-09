const { describe, it, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const matter = require('gray-matter');

const { sanitizeDevtoTags, syncArticle } = require('./sync-devto');

describe('sync-devto (characterization)', () => {
  const originalFetch = global.fetch;
  let tempDir;

  afterEach(() => {
    global.fetch = originalFetch;
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      tempDir = undefined;
    }
  });

  it('sanitizeDevtoTags remove caracteres nao alfanumericos, converte para minusculas e limita a 4 tags', () => {
    assert.deepEqual(
      sanitizeDevtoTags(['Data Science', 'Python-3.12', 'DuckDB!', 'SQL', 'ExtraTag']),
      ['datascience', 'python312', 'duckdb', 'sql']
    );
    assert.deepEqual(sanitizeDevtoTags(['!!!', '']), []);
    assert.deepEqual(sanitizeDevtoTags(null), []);
  });

  it('syncArticle faz POST para artigo novo, forca canonical_url e grava devto_id no frontmatter', async () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'devto-sync-char-'));
    const mdPath = path.join(tempDir, 'meu-post-teste.md');
    const rawMd = [
      '---',
      'title: "Post de Teste"',
      'description: "Descricao do post"',
      'date: "2026-11-04"',
      'published: false',
      'tags: ["Data-Eng", "Python 3"]',
      'canonical_url: "https://exemplo.com/custom"',
      '---',
      '',
      '# Corpo do artigo',
      ''
    ].join('\n');
    fs.writeFileSync(mdPath, rawMd, 'utf-8');

    let capturedUrl = '';
    let capturedOptions = null;

    global.fetch = async (url, options) => {
      capturedUrl = url;
      capturedOptions = options;
      return {
        ok: true,
        status: 201,
        json: async () => ({ id: 424242 })
      };
    };

    const result = await syncArticle(mdPath, 'fake-api-key');

    assert.equal(capturedUrl, 'https://dev.to/api/articles');
    assert.equal(capturedOptions.method, 'POST');
    assert.equal(capturedOptions.headers['api-key'], 'fake-api-key');

    const sentBody = JSON.parse(capturedOptions.body);
    assert.equal(sentBody.article.title, 'Post de Teste');
    assert.equal(sentBody.article.published, false);
    assert.deepEqual(sentBody.article.tags, ['dataeng', 'python3']);
    assert.equal(sentBody.article.canonical_url, 'https://alcamargos.com/blog/meu-post-teste');

    assert.equal(result.updatedLocalFile, true);
    assert.equal(result.slug, 'meu-post-teste');
    assert.equal(result.devtoId, 424242);

    const updated = matter(fs.readFileSync(mdPath, 'utf-8'));
    assert.equal(updated.data.devto_id, 424242);
    assert.equal(updated.data.canonical_url, 'https://alcamargos.com/blog/meu-post-teste');
  });

  it('syncArticle faz PUT quando devto_id ja existe e nao reescreve o arquivo local', async () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'devto-sync-char-'));
    const mdPath = path.join(tempDir, 'artigo-existente.md');
    const rawMd = [
      '---',
      'title: "Artigo Existente"',
      'description: "Resumo"',
      'date: "2026-11-04"',
      'published: true',
      'tags: ["angular"]',
      'devto_id: 777',
      '---',
      '',
      'Conteudo atualizado.'
    ].join('\n');
    fs.writeFileSync(mdPath, rawMd, 'utf-8');

    let capturedUrl = '';
    let capturedMethod = '';

    global.fetch = async (url, options) => {
      capturedUrl = url;
      capturedMethod = options.method;
      return {
        ok: true,
        status: 200,
        json: async () => ({ id: 777 })
      };
    };

    const result = await syncArticle(mdPath, 'fake-api-key');

    assert.equal(capturedUrl, 'https://dev.to/api/articles/777');
    assert.equal(capturedMethod, 'PUT');
    assert.equal(result.updatedLocalFile, false);
    assert.equal(result.devtoId, 777);
    assert.equal(fs.readFileSync(mdPath, 'utf-8'), rawMd);
  });
});
