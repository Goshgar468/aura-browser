import type { StorageAdapter } from '../storage/storage-interface.js';
import { migrateSettings, validateSettings } from '../storage/migration.js';
import { defaultSettings, type AuraSettings } from './defaults.js';

export class SettingsManager {
  constructor(private readonly storage: StorageAdapter) {}
  async load(): Promise<AuraSettings> {
    const saved = await this.storage.get<unknown>('aura.settings');
    return migrateSettings(saved);
  }
  async save(settings: AuraSettings): Promise<AuraSettings> {
    if (!validateSettings(settings)) throw new Error('Invalid AURA settings');
    await this.storage.set('aura.settings', settings);
    return settings;
  }
  async reset(): Promise<AuraSettings> {
    const settings = structuredClone(defaultSettings);
    await this.save(settings);
    return settings;
  }
  async importJson(json: string): Promise<AuraSettings> {
    const candidate: unknown = JSON.parse(json);
    if (!validateSettings(candidate)) throw new Error('Invalid AURA configuration');
    return this.save(migrateSettings(candidate));
  }
  async exportJson(): Promise<string> { return JSON.stringify(await this.load(), null, 2); }
}
