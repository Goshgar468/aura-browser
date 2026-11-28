import type { StorageAdapter } from '../../../shared/storage/storage-interface.js';
export class FirefoxStorageAdapter implements StorageAdapter {
  private get api(): typeof browser | undefined { return typeof browser === 'undefined' ? undefined : browser; }
  async get<T>(key: string): Promise<T | undefined> {
    if (!this.api) return undefined;
    const result = await this.api.storage.local.get(key) as Record<string, unknown>;
    return result[key] as T | undefined;
  }
  async set<T>(key: string, value: T): Promise<void> { await this.api?.storage.local.set({ [key]: value }); }
  async remove(key: string): Promise<void> { await this.api?.storage.local.remove(key); }
}
