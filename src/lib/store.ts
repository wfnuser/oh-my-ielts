/**
 * Synchronous key-value facade backed by IndexedDB.
 *
 * Why this shape: the app code reads/writes progress synchronously in many
 * places (useState initializers, effects). IndexedDB is async, so we hydrate
 * an in-memory cache from IndexedDB once at startup (`initStore`, awaited before
 * the app renders), then serve reads from the cache and mirror every write back
 * to IndexedDB in the background. IndexedDB is the durable source of truth.
 *
 * On first run we migrate any legacy `ielts*` entries from localStorage so
 * existing users keep their progress.
 */

import { idbGetAll, idbSet, idbDelete, idbClear } from './idb';

const LEGACY_PREFIX = 'ielts';

const cache = new Map<string, string>();
let initialized = false;

export async function initStore(): Promise<void> {
  if (initialized) return;
  try {
    const all = await idbGetAll();
    const keys = Object.keys(all);
    if (keys.length > 0) {
      for (const k of keys) cache.set(k, all[k]);
    } else {
      // No IndexedDB data yet — migrate legacy localStorage progress, if any.
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith(LEGACY_PREFIX)) continue;
        const v = localStorage.getItem(k);
        if (v === null) continue;
        cache.set(k, v);
        void idbSet(k, v);
      }
    }
  } catch (err) {
    // If IndexedDB is unavailable (private mode, etc.) we still function via the
    // in-memory cache for this session; data just won't persist.
    console.warn('[store] IndexedDB init failed, falling back to in-memory only', err);
  }
  initialized = true;
}

export function get(key: string): string | null {
  return cache.has(key) ? cache.get(key)! : null;
}

export function set(key: string, value: string): void {
  cache.set(key, value);
  void idbSet(key, value).catch((err) => console.warn('[store] idbSet failed', key, err));
}

export function remove(key: string): void {
  cache.delete(key);
  void idbDelete(key).catch((err) => console.warn('[store] idbDelete failed', key, err));
}

export function clear(): void {
  cache.clear();
  void idbClear().catch((err) => console.warn('[store] idbClear failed', err));
}
