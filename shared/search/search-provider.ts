import { searchEngines, type SearchProvider } from './search-engine.js';
export function resolveSearchTarget(input: string, provider: SearchProvider): string {
  const value = input.trim();
  if (!value) return searchEngines[provider].url('');
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(value)) return `https://${value}`;
  return searchEngines[provider].url(value);
}
