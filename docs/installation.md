# Installation

## Development build

```bash
npm install
npm run build
```

Load `dist/chromium` as an unpacked Chromium extension or load `dist/firefox/manifest.json` temporarily in Firefox.

## Release ZIP

```bash
npm run package
```

Use the matching ZIP for each browser. Mozilla signing is required for ordinary permanent Firefox distribution.
