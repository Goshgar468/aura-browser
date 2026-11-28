import type { BrowserAdapter } from '../../../shared/core/browser-adapter.js';
import { ChromeStorageAdapter } from './storage.js';
export const chromiumAdapter: BrowserAdapter = {
  family: 'chromium', storage: new ChromeStorageAdapter(),
  capabilities: {
    sidePanel: typeof globalThis.chrome !== 'undefined' && typeof chrome.sidePanel !== 'undefined',
    sidebarAction: false,
    history: typeof globalThis.chrome !== 'undefined' && typeof chrome.history !== 'undefined',
    bookmarks: typeof globalThis.chrome !== 'undefined' && typeof chrome.bookmarks !== 'undefined'
  }
};
