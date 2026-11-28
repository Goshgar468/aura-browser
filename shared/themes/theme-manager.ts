import type { AuraSettings } from '../settings/defaults.js';
export interface ThemePreset { name: string; values: AuraSettings['appearance'] }
export const themePresets: ThemePreset[] = [
  { name: 'AURA Dark', values: { theme: 'dark', accent: '#9b8cff', surface: '#191a20', text: '#f4f4f5', muted: '#92939e', radius: 14, blur: 18, shadow: 40, fontSize: 16, animationSpeed: 180 } },
  { name: 'AURA Light', values: { theme: 'light', accent: '#6959c7', surface: '#ffffff', text: '#17181d', muted: '#676a78', radius: 14, blur: 12, shadow: 20, fontSize: 16, animationSpeed: 180 } }
];
export function applyTheme(settings: AuraSettings, root: HTMLElement = document.documentElement): void {
  const theme = settings.appearance;
  root.style.setProperty('--aura-accent', theme.accent);
  root.style.setProperty('--aura-surface', theme.surface);
  root.style.setProperty('--aura-text', theme.text);
  root.style.setProperty('--aura-muted', theme.muted);
  root.style.setProperty('--aura-radius', `${theme.radius}px`);
  root.style.setProperty('--aura-blur', `${theme.blur}px`);
  root.style.setProperty('--aura-shadow', `${theme.shadow / 100}`);
  root.style.setProperty('--aura-font-size', `${theme.fontSize}px`);
  root.dataset.auraTheme = theme.theme;
}
