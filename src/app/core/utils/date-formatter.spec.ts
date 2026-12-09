import { formatArticleDate, formatShortArticleDate } from './date-formatter';

describe('date-formatter (characterization)', () => {
  describe('formatArticleDate', () => {
    it('deve formatar data ISO valida no locale padrao pt-BR em UTC', () => {
      const formatted = formatArticleDate('2026-11-02');
      expect(formatted).toContain('2026');
      expect(formatted).toContain('02');
      expect(formatted.toLowerCase()).toContain('nov');
    });

    it('deve formatar data ISO valida quando locale en-US e informado', () => {
      const formatted = formatArticleDate('2026-11-02', 'en-US');
      expect(formatted).toBe('Nov 02, 2026');
    });

    it('deve retornar string vazia quando entrada for vazia', () => {
      expect(formatArticleDate('')).toBe('');
    });

    it('deve retornar a string original quando formato for invalido', () => {
      expect(formatArticleDate('data-invalida')).toBe('data-invalida');
      expect(formatArticleDate('2026-11')).toBe('2026-11');
    });
  });

  describe('formatShortArticleDate', () => {
    it('deve formatar data ISO valida sem ano no locale en-US', () => {
      const formatted = formatShortArticleDate('2026-11-04', 'en-US');
      expect(formatted).toBe('Nov 04');
    });

    it('deve formatar data ISO valida sem ano no locale padrao pt-BR', () => {
      const formatted = formatShortArticleDate('2026-11-04');
      expect(formatted).toContain('04');
      expect(formatted.toLowerCase()).toContain('nov');
      expect(formatted).not.toContain('2026');
    });

    it('deve retornar string vazia para entrada vazia e fallback para formato invalido', () => {
      expect(formatShortArticleDate('')).toBe('');
      expect(formatShortArticleDate('invalido')).toBe('invalido');
    });
  });
});
