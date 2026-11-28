# Compact Mode

Compact Mode is disabled by default. It can reduce New Tab clock scale and search row height in the AURA dashboard.

## Firefox userChrome.css

The browser/native chrome package is not installed or applied by AURA. A future or manual `userChrome.css` package can compact Firefox toolbars and tabs but requires Firefox configuration changes and can break after browser updates.

## Chromium

Extensions cannot freely restyle the Chromium native toolbar or tabs. AURA only applies supported compact behavior inside its own pages.
