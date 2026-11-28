import { defaultSettings, type AuraSettings } from '../settings/defaults.js';

export function validateSettings(value: unknown): value is AuraSettings {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<AuraSettings>;
  return candidate.version === 1 && typeof candidate.appearance === 'object' && typeof candidate.sidebar === 'object';
}

export function migrateSettings(value: unknown): AuraSettings {
  if (!validateSettings(value)) return structuredClone(defaultSettings);
  return { ...structuredClone(defaultSettings), ...value,
    appearance: { ...defaultSettings.appearance, ...value.appearance },
    newTab: { ...defaultSettings.newTab, ...value.newTab },
    floatingSearch: { ...defaultSettings.floatingSearch, ...value.floatingSearch },
    sidebar: { ...defaultSettings.sidebar, ...value.sidebar },
    compactMode: { ...defaultSettings.compactMode, ...value.compactMode },
    privacy: { ...defaultSettings.privacy, ...value.privacy }
  };
}
