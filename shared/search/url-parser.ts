export function isDirectUrl(input: string): boolean {
  const value = input.trim();
  if (/^https?:\/\//i.test(value)) return true;
  if (/^[\w.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(value)) return true;
  return false;
}
export function normalizeUrl(input: string): string {
  const value = input.trim();
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}
