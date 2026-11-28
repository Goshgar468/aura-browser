import type { StorageAdapter } from '../../../shared/storage/storage-interface.js';
export class ChromeStorageAdapter implements StorageAdapter {
  async get<T>(key: string): Promise<T | undefined> {
    const area = globalThis.chrome?.storage?.local;
    if (!area) return undefined;
    const result = await area.get(key) as Record<string, unknown>;
    return result[key] as T | undefined;
  }
  async set<T>(key: string, value: T): Promise<void> {
    await globalThis.chrome?.storage?.local.set({ [key]: value });
  }
  async remove(key: string): Promise<void> { await globalThis.chrome?.storage?.local.remove(key); }
}
