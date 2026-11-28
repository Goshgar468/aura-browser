# AURA Browser

**Your Browser. Your Rules.**

AURA is an open-source, local-first browser customization extension for Chromium and Firefox. It provides a configurable New Tab, keyboard-accessible floating search, persistent appearance settings, and a modular settings application.

## Working features

- Premium New Tab dashboard with clock, date, greeting, quick links, themes, and compact density.
- Floating search page with URL detection and Google, DuckDuckGo, Bing, and Brave Search providers.
- Settings dashboard with live theme controls, New Tab controls, search provider, sidebar and compact toggles, privacy controls, export/import, and reset.
- Versioned local settings with import validation and migration.
- Separate Chromium MV3 and Firefox MV3-compatible package builds.
- Optional `history` and `bookmarks` permissions; neither is required for core search.

## Browser compatibility

| Browser | Status | Notes |
|---|---|---|
| Chrome | Initial build target | Install the generated Chromium unpacked folder. Manifest APIs must be tested by the maintainer. |
| Edge / Brave | Initial build target | Chromium build is compatible where APIs and MV3 behavior align. |
| Firefox 128+ | Initial build target | Firefox build uses Manifest V3 and WebExtension storage APIs. Sidebar integration remains capability-gated. |

## Installation

### Chromium

1. Run `npm install && npm run build:chromium`.
2. Open `chrome://extensions`.
3. Enable Developer mode.
4. Choose **Load unpacked** and select `dist/chromium`.

### Firefox

1. Run `npm install && npm run build:firefox`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Choose **Load Temporary Add-on** and select `dist/firefox/manifest.json`.
Temporary add-ons stop after Firefox closes. Permanent distribution requires Mozilla signing.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run test
npm run build
npm run validate
npm run package
```

Release packages are written to `dist/AURA-Chromium.zip` and `dist/AURA-Firefox.zip`.

## Privacy

AURA does not use telemetry or analytics. Settings remain in browser storage. Search queries are sent only to the search provider selected by the user when they submit a query. History and bookmark APIs are not requested by default.

## Known limitations

- An extension cannot replace the native browser address bar or omnibox.
- Chromium native browser chrome cannot be modified freely; compact behavior is limited to AURA pages.
- Firefox sidebar behavior depends on supported sidebar APIs and browser setup.
- Native bookmarks and history management require explicit optional permissions and remain browser-dependent.
- Firefox `userChrome.css` is not applied automatically. It is an advanced, unsupported browser customization package.
