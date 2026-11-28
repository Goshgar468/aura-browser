import { describe, expect, it } from 'vitest';
import { isDirectUrl, normalizeUrl } from '../../shared/search/url-parser.js';
import { resolveSearchTarget } from '../../shared/search/search-provider.js';
describe('search',()=>{
 it('detects direct urls',()=>{expect(isDirectUrl('https://example.com')).toBe(true);expect(isDirectUrl('example.com')).toBe(true);expect(isDirectUrl('cats')).toBe(false);});
 it('normalizes hostnames',()=>{expect(normalizeUrl('example.com')).toBe('https://example.com');});
 it('builds provider searches',()=>{expect(resolveSearchTarget('open source','duckduckgo')).toContain('duckduckgo.com');});
 it('preserves direct URLs',()=>{expect(resolveSearchTarget('example.com','google')).toBe('https://example.com');});
});
