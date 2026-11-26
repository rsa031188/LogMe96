# Architecture and Technical Reference

## 1. Scope

LogMe96 v1.5.0 is a Google Chrome extension built on **Manifest V3**. The supplied package consists of HTML, CSS, JavaScript, JSON data, and PNG icons. This distribution declares no proprietary backend, first-party API, or build pipeline.

This document describes the implementation represented by the packaged source files. It is a technical map of the extension, not an independent code audit.

## 2. Component architecture

```mermaid
flowchart LR
    A[Chrome extension action] --> B[service-worker.js]
    B --> C[dashboard.html]
    C --> D[popup.css + dashboard.css]
    C --> E[popup.js]
    E --> F[i18n.js]
    E --> G[services.json]
    E <--> H[chrome.storage.local]
    E --> I[Chrome windows API]
    E --> J[Chrome runtime API]
    I --> K[Third-party websites]
```

### Runtime flow

1. The user clicks the LogMe96 toolbar action.
2. `service-worker.js` creates a new tab for `dashboard.html` using the extension runtime URL and the tabs API.
3. The dashboard loads its shared and page-specific stylesheets and application script.
4. `popup.js` loads the bundled service catalog and reads persisted preferences from `chrome.storage.local`.
5. `i18n.js` supplies translated interface strings and category labels.
6. User actions update the in-memory interface state and persist relevant preferences locally. Window workflows use the Chrome windows API to open destination URLs.

## 3. Manifest configuration

`manifest.json` declares:

| Property | Value |
|---|---|
| `manifest_version` | `3` |
| `name` | `LogMe96 — Alternador de Contas` |
| `short_name` | `LogMe96` |
| `version` | `1.5.0` |
| `permissions` | `storage` |
| Background worker | `service-worker.js` |
| Extension action | Toolbar title and icons |
| Icons | 16, 32, 48, and 128 px |

The action click is handled by the service worker, which opens `dashboard.html` in a new tab. The manifest does not declare host permissions, `tabs`, `windows`, or `nativeMessaging` permissions in this release.

## 4. Interface layer

`dashboard.html` defines the full-page dashboard and its interaction points. The styles are split between:

- `popup.css`: shared controls, cards, and visual components.
- `dashboard.css`: full-page layout, responsive sizing, and dashboard-specific presentation.

The dashboard uses localization attributes such as `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, and `data-i18n-title` to identify visible text, placeholders, accessible labels, and title text.

Although the application files are named `popup.js` and `popup.css`, they are loaded by `dashboard.html` in this release. The primary UI is a full Chrome tab, not a small popup panel.

## 5. Application logic

`popup.js` centralizes the main application behavior:

- Load and normalize the built-in catalog and saved preferences.
- Search, filter, and render service cards.
- Manage favorites and recent services.
- Manage shortcut visibility and ordering.
- Create, edit, and delete custom shortcuts.
- Create, update, and delete collections.
- Open services, collections, and multi-window layouts.
- Export, validate, sanitize, and import backups.
- Persist user preferences and organization data.

## 6. Internationalization

`i18n.js` provides interface strings, category names, category grouping, and category ordering for five language codes:

| Code | Language |
|---|---|
| `en` | English |
| `pt` | Portuguese |
| `es` | Spanish |
| `de` | German |
| `fr` | French |

English (`en`) is the default language when no valid saved language preference is available. The current language is stored locally.

## 7. Built-in service catalog

`services.json` contains 300 service records across 20 categories. A base record contains:

| Field | Expected type | Description |
|---|---|---|
| `id` | string | Stable, unique service identifier. |
| `name` | string | Display name. |
| `category` | string | Internal category key. |
| `domain` | string | Service domain. |
| `url` | string | Destination URL. |

User-created shortcuts are held separately and receive a `custom: true` marker, an `icon` value, and a `color` value. Custom IDs are generated with `crypto.randomUUID()` and the `custom-` prefix.

### Category distribution

| Category key | Count | Category key | Count |
|---|---:|---|---:|
| `ai` | 35 | `streaming` | 30 |
| `erp` | 25 | `social_meta` | 20 |
| `office` | 20 | `development` | 18 |
| `productivity` | 16 | `meetings` | 15 |
| `google` | 12 | `social` | 12 |
| `crm` | 12 | `microsoft` | 10 |
| `cloud` | 10 | `design` | 10 |
| `finance` | 10 | `shopping` | 10 |
| `education` | 10 | `cloud_dev` | 10 |
| `marketing` | 8 | `travel` | 7 |

## 8. Local persistence model

The extension uses `chrome.storage.local`. The main storage keys are:

| Key | Stored content |
|---|---|
| `favorites` | IDs of favorite services. |
| `language` | Selected interface language. |
| `customServices` | User-created shortcuts. |
| `recent` | Up to 12 recently used service IDs. |
| `disabledServices` | Service IDs hidden from the dashboard. |
| `uiPreferences` | Theme and layout preferences. |
| `collections` | Collections and their associated service IDs. |
| `serviceOrder` | User-defined service order. |
| `activeCollection` | Currently selected collection. |

During initialization, saved IDs are filtered and normalized against known catalog and custom-shortcut IDs. This helps prevent references to services that no longer exist in the available data.

## 9. Validation rules and limits

| Item | Rule |
|---|---|
| Custom shortcut URL | HTTPS only. |
| Embedded URL credentials | Rejected. |
| Shortcut name | Maximum 60 characters. |
| Shortcut URL input | Up to 2,048 characters. |
| Shortcut monogram | Maximum 4 characters. |
| Collection name | Maximum 40 characters. |
| Number of collections | Maximum 100. |
| Backup file | Maximum 2 MB. |
| Backup format marker | `format: "logme96-backup"`. |
| Backup schema version | `version: 1`. |
| Duplicate custom shortcuts | Duplicate IDs and normalized URLs are rejected. |

## 10. Window workflows

The application uses `chrome.windows.create()` to open services:

- **Compare 2:** creates two `normal` windows for two different selected services. Window dimensions are calculated from the available screen area.
- **2 Accounts:** creates one `normal` window and one `incognito` window after checking `chrome.extension.isAllowedIncognitoAccess()`.
- **Open 2–4 Windows:** creates two, three, or four `normal` windows for the same URL, arranged in two columns.
- **Open collection:** passes the active collection's destination URLs to a new Chrome window, where they are opened as tabs.

These operations do not create independent browser profiles. Cookie and session separation is controlled by Chrome. Normal windows in the same profile share the profile's session; incognito windows share the same incognito session with one another.

## 11. Backup format and import flow

The exported JSON contains the following top-level fields:

```json
{
  "format": "logme96-backup",
  "version": 1,
  "exportedAt": "<timestamp>",
  "data": {
    "...": "user preferences and organization data"
  }
}
```

The `data` object contains user preferences and organization state. The built-in `services.json` catalog is not duplicated in the backup.

Import processing follows this sequence:

1. Check the selected file size.
2. Ask the user for confirmation.
3. Parse the JSON.
4. Validate the format marker and schema version.
5. Sanitize custom shortcuts and their URLs.
6. Validate collections, preferences, and identifiers.
7. Persist accepted values to `chrome.storage.local`.
8. Refresh application state and render the dashboard again.

During export, the URL sanitizer removes query parameters with common credential, token, and key names, as well as fragments that contain recognized sensitive names. This is a defensive filter, not a guarantee that every possible secret will be identified.

## 12. Maintenance guidance

- Preserve stable, unique IDs in `services.json`.
- Validate destination URLs before adding catalog records.
- Update all five language dictionaries when adding interface strings.
- Keep the manifest permissions limited to what the implementation requires.
- Do not introduce remote data collection without an explicit privacy review and updated documentation.
- Test invalid backups and older saved data after changing the storage or backup schema.
- Test window workflows in real Chrome; mocked APIs cannot reproduce every browser restriction.
- Update this document when changing runtime behavior, data limits, or permissions.
