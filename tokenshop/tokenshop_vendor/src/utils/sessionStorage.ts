/**
 * Minimal persisted-session helper. Uses the browser's localStorage when
 * running on web (react-native-web) so a page refresh doesn't log the
 * vendor out. On native, localStorage isn't available, so it silently
 * no-ops (the session simply won't survive an app restart there).
 */

const STORAGE_KEY = 'tokenshop_vendor_session';

export interface StoredSession {
  token: string;
  vendorId: number;
}

function getLocalStorage(): { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem(key: string): void } | undefined {
  const globalObj = globalThis as unknown as { window?: { localStorage?: unknown } };
  const storage = globalObj.window?.localStorage;
  return storage as ReturnType<typeof getLocalStorage>;
}

export function saveSession(session: StoredSession): void {
  const storage = getLocalStorage();
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore storage failures (e.g. private browsing quota errors)
  }
}

export function loadSession(): StoredSession | null {
  const storage = getLocalStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.token === 'string' && typeof parsed.vendorId === 'number') {
      return parsed as StoredSession;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  const storage = getLocalStorage();
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
