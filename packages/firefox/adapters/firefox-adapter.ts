import type { BrowserAdapter } from '../../../shared/core/browser-adapter.js';
import { FirefoxStorageAdapter } from './storage.js';
export const firefoxAdapter: BrowserAdapter = {
  family: 'firefox', storage: new FirefoxStorageAdapter(),
  capabilities: {
    sidePanel: false,
    sidebarAction: typeof globalThis.browser !== 'undefined' && typeof browser.sidebarAction !== 'undefined',
    history: typeof globalThis.browser !== 'undefined' && typeof browser.history !== 'undefined',
    bookmarks: typeof globalThis.browser !== 'undefined' && typeof browser.bookmarks !== 'undefined'
  }
};
