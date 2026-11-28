# Architecture

Shared code contains settings, storage, themes, search, event, feature, and style modules. Shared UI code must not call `chrome.*` or `browser.*` directly.

Browser adapters provide storage and capability detection. The Chromium and Firefox builds have separate manifests and background scripts. Vite produces the shared applications, then build scripts copy the correct manifest and scripts into each package.
