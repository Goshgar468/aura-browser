export interface Suggestion { title: string; url: string; kind: 'search' | 'bookmark' | 'history' }
export function recentSearchSuggestion(input: string): Suggestion | null {
  if (!input.trim()) return null;
  return { title: input, url: input, kind: 'search' };
}
