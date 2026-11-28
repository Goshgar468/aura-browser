# Contributing

## Setup

Use Node.js 20 or newer. Run `npm install`, `npm run typecheck`, and `npm run test` before submitting changes.

## Pull requests

- Keep browser APIs out of shared UI code.
- Keep optional features disabled by default.
- Use the storage and settings abstractions.
- Add tests for settings, migration, search parsing, and capability fallbacks.
- Document permission or browser API changes.
- Do not add telemetry or remote code.

## Browser builds

Run `npm run build:chromium` and `npm run build:firefox`, then load the appropriate folder in a browser.
