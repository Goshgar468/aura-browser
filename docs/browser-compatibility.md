# Browser Compatibility

## Chromium

Minimum target: Chrome and equivalent Chromium versions that support Manifest V3 and the APIs used by the build. `sidePanel` is capability-gated and is not assumed from family membership.

## Firefox

Minimum target: Firefox 128. The build uses Firefox's WebExtension storage and command APIs. `sidebarAction` availability is detected through the adapter. Permanent distribution requires signing by Mozilla.

## Unsupported behavior

Search, New Tab, settings, appearance, and compact dashboard behavior do not depend on private APIs. Native sidebar, bookmark, history, browser chrome, and keyboard behavior can vary and are disabled or documented when unsupported.
