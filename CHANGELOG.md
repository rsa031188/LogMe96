# Changelog

All notable changes to LogMe96 are documented in this file.

## [1.5.0] — 2026-11-22

### Features and user experience

- Integrated catalog containing 300 online services.
- Full dashboard opens in a new Chrome tab.
- English interface by default, with Portuguese, Spanish, German, and French support.
- Search shortcuts: `/` and `Ctrl/⌘ + K`.
- Filters for categories, favorites, recent services, custom shortcuts, and collections.
- Create, edit, and delete custom shortcuts with a name, HTTPS URL, monogram, and color.
- Custom collections with member editing and the ability to open active services as tabs in a new window.
- Shortcut reordering and visibility controls.
- Light and dark themes, plus grid, compact, and list layouts.
- Side-by-side comparison of two services in separate windows.
- Open the same service in two to four normal Chrome windows.
- Normal/incognito window mode, subject to Chrome's incognito permission.
- Local JSON backup export and import.

### Security and privacy

- The manifest declares only the `storage` permission.
- HTTPS validation for custom shortcut URLs.
- Custom URLs containing embedded credentials are rejected.
- Backup format, version, size, and structure validation.
- Common credential-related query parameters and recognized sensitive fragments are removed during backup export.
- No password storage, proprietary backend, or integrated analytics are included.

### Recorded validation

- JavaScript syntax checks and JSON validity checks for the manifest and catalog.
- Checks for 300 unique service IDs, category data, language data, and JavaScript selectors matching HTML IDs.
- Automated exercises using mocked Chrome APIs for backup/import, invalid backup handling, URL parameter filtering, custom shortcut editing, collection membership and opening, reordering, and opening four normal windows.

### Known limitations

- Does not create browser profiles or arbitrary independent sessions.
- Does not automate authentication on third-party services.
- Does not include a Native Messaging integration.
- Not published on the Chrome Web Store in this release.
