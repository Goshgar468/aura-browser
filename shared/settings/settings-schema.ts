export const SETTINGS_SCHEMA_VERSION = 1;

export type SettingPath =
  | 'appearance.theme' | 'appearance.accent' | 'appearance.radius'
  | 'newTab.clock' | 'newTab.date' | 'newTab.greeting' | 'floatingSearch.provider'
  | 'sidebar.enabled' | 'compactMode.enabled' | 'privacy.historySuggestions';
