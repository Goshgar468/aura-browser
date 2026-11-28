import { describe, expect, it } from 'vitest';
import { defaultSettings } from '../../shared/settings/defaults.js';
import { migrateSettings, validateSettings } from '../../shared/storage/migration.js';
import { SettingsManager } from '../../shared/settings/settings-manager.js';
import type { StorageAdapter } from '../../shared/storage/storage-interface.js';

class MemoryStorage implements StorageAdapter {
  values = new Map<string, unknown>();
  async get<T>(key:string){return this.values.get(key) as T|undefined;} async set<T>(key:string,value:T){this.values.set(key,value);} async remove(key:string){this.values.delete(key);}
}
describe('AURA settings',()=>{
  it('defaults optional features off',()=>{expect(defaultSettings.sidebar.enabled).toBe(false);expect(defaultSettings.compactMode.enabled).toBe(false);expect(defaultSettings.privacy.historySuggestions).toBe(false);});
  it('round trips settings',async()=>{const storage=new MemoryStorage();const manager=new SettingsManager(storage);const saved=await manager.save(defaultSettings);expect(await manager.load()).toEqual(saved);});
  it('rejects invalid imports',async()=>{const manager=new SettingsManager(new MemoryStorage());await expect(manager.importJson('{"sidebar":{}}')).rejects.toThrow();});
  it('migrates incomplete settings',()=>{expect(migrateSettings({version:1,appearance:{},sidebar:{}}).version).toBe(1);});
  it('validates versioned settings',()=>{expect(validateSettings(defaultSettings)).toBe(true);expect(validateSettings({})).toBe(false);});
});
