import { build } from 'vite';
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist/firefox', { recursive: true, force: true });
await mkdir('dist/firefox/apps', { recursive: true });
await build({ build: { outDir: 'dist/.vite', emptyOutDir: true }, logLevel: 'warn' });
await cp('dist/.vite', 'dist/firefox', { recursive: true });
await cp('packages/firefox/manifest.json', 'dist/firefox/manifest.json');
await cp('packages/firefox/background.js', 'dist/firefox/background.js');
await mkdir('dist/firefox/assets/icons', { recursive: true });
await cp('assets/icons', 'dist/firefox/assets/icons', { recursive: true });
console.log('Firefox build created at dist/firefox');
