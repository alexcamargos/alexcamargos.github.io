/**
 * Utilitarios defensivos para leitura e escrita em Web Storage (localStorage).
 * Evita falhas em ambientes sem storage disponivel (ex.: Node 26+ sem --localstorage-file,
 * SSR ou navegadores em modo restrito com SecurityError/QuotaExceededError).
 */

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

function resolveStorage(storage?: Partial<StorageLike> | null): Partial<StorageLike> | null {
  if (storage !== undefined) {
    return storage;
  }

  try {
    if (typeof globalThis === 'undefined') {
      return null;
    }
    return (globalThis as { localStorage?: Partial<StorageLike> }).localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Le uma chave do storage de forma segura, retornando null se indisponivel ou bloqueado.
 */
export function safeGetStorageItem(
  key: string,
  storage?: Partial<StorageLike> | null
): string | null {
  const target = resolveStorage(storage);
  if (!target || typeof target.getItem !== 'function') {
    return null;
  }

  try {
    return target.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Persiste uma chave no storage de forma segura, retornando true se gravado com sucesso.
 */
export function safeSetStorageItem(
  key: string,
  value: string,
  storage?: Partial<StorageLike> | null
): boolean {
  const target = resolveStorage(storage);
  if (!target || typeof target.setItem !== 'function') {
    return false;
  }

  try {
    target.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
