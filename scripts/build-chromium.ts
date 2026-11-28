import { build } from 'vite';
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist/chromium', { recursive: true, force: true });
await mkdir('dist/chromium/apps', { recursive: true });
await build({ build: { outDir: 'dist/.vite', emptyOutDir: true }, logLevel: 'warn' });
await cp('dist/.vite', 'dist/chromium', { recursive: true });
await cp('packages/chromium/manifest.json', 'dist/chromium/manifest.json');
await cp('packages/chromium/background.js', 'dist/chromium/background.js');
await mkdir('dist/chromium/assets/icons', { recursive: true });
await cp('assets/icons', 'dist/chromium/assets/icons', { recursive: true });
console.log('Chromium build created at dist/chromium');
