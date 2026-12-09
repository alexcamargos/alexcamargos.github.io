import { safeGetStorageItem, safeSetStorageItem, StorageLike } from './safe-storage';

describe('safe-storage', () => {
  it('deve ler e gravar valores quando storage valido e fornecido', () => {
    const store = new Map<string, string>();
    const memoryStorage: StorageLike = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      }
    };

    expect(safeGetStorageItem('lang', memoryStorage)).toBeNull();
    expect(safeSetStorageItem('lang', 'pt', memoryStorage)).toBe(true);
    expect(safeGetStorageItem('lang', memoryStorage)).toBe('pt');
  });

  it('deve retornar fallback seguro quando storage for nulo ou sem metodos', () => {
    expect(safeGetStorageItem('theme', null)).toBeNull();
    expect(safeSetStorageItem('theme', 'dark', null)).toBe(false);
    expect(safeGetStorageItem('theme', {})).toBeNull();
    expect(safeSetStorageItem('theme', 'dark', {})).toBe(false);
  });

  it('deve retornar fallback seguro quando storage lancar excecao de seguranca ou cota', () => {
    const throwingStorage: StorageLike = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      }
    };

    expect(safeGetStorageItem('lang', throwingStorage)).toBeNull();
    expect(safeSetStorageItem('lang', 'en', throwingStorage)).toBe(false);
  });
});
