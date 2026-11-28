export interface AuraSettings {
  version: 1;
  general: { launchBehavior: 'newtab' | 'restore' };
  appearance: { theme: 'dark' | 'light' | 'system' | 'custom'; accent: string; surface: string; text: string; muted: string; radius: number; blur: number; shadow: number; fontSize: number; animationSpeed: number };
  newTab: { clock: boolean; date: boolean; greeting: boolean; compact: boolean };
  floatingSearch: { shortcut: 'Alt+Space'; provider: 'google' | 'duckduckgo' | 'bing' | 'brave' };
  sidebar: { enabled: boolean; position: 'left' | 'right'; width: number };
  compactMode: { enabled: boolean; density: 'cozy' | 'compact'; animationIntensity: 'reduced' | 'normal' };
  privacy: { historySuggestions: boolean };
}

export const defaultSettings: AuraSettings = {
  version: 1,
  general: { launchBehavior: 'newtab' },
  appearance: { theme: 'dark', accent: '#9b8cff', surface: '#191a20', text: '#f4f4f5', muted: '#92939e', radius: 14, blur: 18, shadow: 40, fontSize: 16, animationSpeed: 180 },
  newTab: { clock: true, date: true, greeting: true, compact: false },
  floatingSearch: { shortcut: 'Alt+Space', provider: 'google' },
  sidebar: { enabled: false, position: 'left', width: 280 },
  compactMode: { enabled: false, density: 'compact', animationIntensity: 'normal' },
  privacy: { historySuggestions: false }
};
