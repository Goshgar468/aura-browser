import './newtab.css';
import { AuraApp } from '../../shared/core/app.js';
import { applyTheme } from '../../shared/themes/theme-manager.js';
import { defaultSettings, type AuraSettings } from '../../shared/settings/defaults.js';
import { migrateSettings } from '../../shared/storage/migration.js';

const app = new AuraApp();
app.start();

async function loadSettings(): Promise<AuraSettings> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const result = await chrome.storage.local.get('aura.settings') as Record<string, unknown>;
      return migrateSettings(result['aura.settings']);
    }
  } catch { /* local fallback */ }
  try {
    if (typeof browser !== 'undefined' && browser.storage?.local) {
      const result = await browser.storage.local.get('aura.settings') as Record<string, unknown>;
      return migrateSettings(result['aura.settings']);
    }
  } catch { /* local fallback */ }
  return structuredClone(defaultSettings);
}

const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>';
const gear = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.7-1L14.5 3h-4l-.4 3a8 8 0 0 0-1.7 1l-2.3-1-2 3.4L6 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 1.7 1l.4 3h4l.3-3a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z"/></svg>';

loadSettings().then(settings => {
  applyTheme(settings);
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  document.body.classList.toggle('compact', settings.newTab.compact || settings.compactMode.enabled);
  document.querySelector('#app')!.innerHTML = `
    <div class="aura-shell">
      <header class="topline"><a class="settings-link" href="../settings/index.html" aria-label="Open AURA settings">${gear}</a></header>
      <section class="center-stage" aria-label="AURA dashboard">
        ${settings.newTab.greeting ? `<p class="greeting">${greeting}</p>` : ''}
        ${settings.newTab.clock ? `<h1 class="time">${time}</h1>` : ''}
        ${settings.newTab.date ? `<p class="date">${date}</p>` : ''}
        <button class="search-trigger" id="search-trigger" aria-label="Open floating search">${icon}<span>Search or enter address</span></button>
        <nav class="shortcuts" aria-label="Quick links">
          <a class="shortcut" href="https://github.com" aria-label="GitHub">GH</a>
          <a class="shortcut" href="https://www.mozilla.org" aria-label="Mozilla">MZ</a>
          <a class="shortcut" href="https://www.google.com" aria-label="Google">G</a>
        </nav>
      </section>
      <footer></footer>
    </div>`;
  document.querySelector('#search-trigger')?.addEventListener('click', () => {
    location.href = '../floating-search/search.html';
  });
});
