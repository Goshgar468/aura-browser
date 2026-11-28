export type SearchProvider = 'google' | 'duckduckgo' | 'bing' | 'brave';
export const searchEngines: Record<SearchProvider, { name: string; url: (q: string) => string }> = {
  google: { name: 'Google', url: q => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
  duckduckgo: { name: 'DuckDuckGo', url: q => `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
  bing: { name: 'Bing', url: q => `https://www.bing.com/search?q=${encodeURIComponent(q)}` },
  brave: { name: 'Brave Search', url: q => `https://search.brave.com/search?q=${encodeURIComponent(q)}` }
};
