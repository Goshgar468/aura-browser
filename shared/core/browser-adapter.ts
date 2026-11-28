import type { StorageAdapter } from '../storage/storage-interface.js';
export interface BrowserCapabilities { sidePanel: boolean; sidebarAction: boolean; history: boolean; bookmarks: boolean }
export interface BrowserAdapter {
  family: 'chromium' | 'firefox';
  storage: StorageAdapter;
  capabilities: BrowserCapabilities;
}
