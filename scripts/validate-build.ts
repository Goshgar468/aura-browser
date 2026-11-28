import { access, readFile } from 'node:fs/promises';

for (const family of ['chromium', 'firefox'] as const) {
  const root = `dist/${family}`;
  await access(`${root}/manifest.json`);
  await access(`${root}/background.js`);
  await access(`${root}/apps/newtab/index.html`);
  await access(`${root}/apps/settings/index.html`);
  await access(`${root}/apps/floating-search/search.html`);
  await access(`${root}/apps/sidebar/index.html`);
  for (const size of [16, 32, 48, 128]) {
    await access(`${root}/assets/icons/aura-${size}.png`);
  }
  const manifest = JSON.parse(await readFile(`${root}/manifest.json`, 'utf8')) as Record<string, unknown>;
  if (manifest['manifest_version'] !== 3) throw new Error(`${family}: Manifest V3 required`);
  console.log(`${family}: validated`);
}
