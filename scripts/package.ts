import { execFileSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
await mkdir('dist', { recursive: true });
const chromiumZip = resolve('dist/AURA-Chromium.zip');
const firefoxZip = resolve('dist/AURA-Firefox.zip');
execFileSync('zip', ['-qr', chromiumZip, '.'], { cwd: resolve('dist/chromium') });
execFileSync('zip', ['-qr', firefoxZip, '.'], { cwd: resolve('dist/firefox') });
console.log('Packages created in dist');
