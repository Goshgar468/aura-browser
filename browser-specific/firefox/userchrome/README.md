# Optional Firefox userChrome.css

This is not installed automatically. Firefox configuration must be enabled manually, and browser updates can break selectors.

1. Open `about:support` and copy the Profile Folder path.
2. Create a `chrome` directory in that profile.
3. Copy `userChrome.css` into it.
4. Enable `toolkit.legacyUserProfileCustomizations.stylesheets` in `about:config`.
5. Restart Firefox and verify that native UI changes are acceptable.

This package is unsupported by Firefox in some configurations and provides no guarantee of stability.
