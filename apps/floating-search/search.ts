import './search.css';
import { resolveSearchTarget } from '../../shared/search/search-provider.js';
import { searchEngines, type SearchProvider } from '../../shared/search/search-engine.js';
import { recentSearchSuggestion } from '../../shared/search/suggestions.js';

let provider: SearchProvider = 'google';
async function initialize(): Promise<void> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const result = await chrome.storage.local.get('aura.settings') as Record<string, unknown>;
      provider = (result['aura.settings'] as {floatingSearch?: {provider?: SearchProvider}} | undefined)?.floatingSearch?.provider ?? 'google';
      return;
    }
  } catch { /* try Firefox fallback */ }
  try {
    if (typeof browser !== 'undefined' && browser.storage?.local) {
      const result = await browser.storage.local.get('aura.settings') as Record<string, unknown>;
      provider = (result['aura.settings'] as {floatingSearch?: {provider?: SearchProvider}} | undefined)?.floatingSearch?.provider ?? 'google';
    }
  } catch { /* default */ }
}

const app = document.querySelector('#app')!;
app.innerHTML = `<section class="overlay" role="dialog" aria-modal="true" aria-label="AURA search"><div class="search-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><input id="query" type="search" autocomplete="off" placeholder="Search or enter address" aria-label="Search or enter address"></div><div class="results" id="results"></div></section>`;
const input = document.querySelector<HTMLInputElement>('#query')!;
const results = document.querySelector('#results')!;
input.focus();
let selected = 0;

function render(): void {
  const value = input.value.trim();
  const suggestion = recentSearchSuggestion(value);
  if (!suggestion) { results.innerHTML = ''; return; }
  results.innerHTML = `<button class="result selected" data-selected="0"><span class="mark">↗</span><span><strong>${escapeHtml(suggestion.title)}</strong><small>Search with ${searchEngines[provider].name}</small></span></button>`;
}
function escapeHtml(value: string): string { const el = document.createElement('span'); el.textContent = value; return el.innerHTML; }
function submit(): void {
  const target = resolveSearchTarget(input.value, provider);
  if (target) location.href = target;
}
input.addEventListener('input', () => { selected = 0; render(); });
input.addEventListener('keydown', event => {
  if (event.key === 'Escape') location.href = '../newtab/index.html';
  if (event.key === 'Enter') submit();
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') event.preventDefault();
});
results.addEventListener('click', submit);
initialize();
