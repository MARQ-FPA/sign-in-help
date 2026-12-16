const PREFIX = 'sign-in-help:';

/**
 * localStorage that never throws. Private browsing, a full quota, or a blocked
 * storage policy just means the page forgets between visits.
 */
export function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeStored(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Not remembered; the page still works.
  }
}
