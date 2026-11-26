<div align="center">
  <img src="icons/icon128.png" width="88" alt="LogMe96 icon">
  <h1>LogMe96</h1>
  <p><strong>Your centralized hub for accessing, organizing, and managing online services.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome Manifest V3">
    <img src="https://img.shields.io/badge/Version-1.5.0-202A36" alt="Version 1.5.0">
    <img src="https://img.shields.io/badge/Catalog-300%20services-16A085" alt="300 services">
    <img src="https://img.shields.io/badge/Languages-5-8E6AC8" alt="5 languages">
    <img src="https://img.shields.io/badge/Storage-local-16A085" alt="Local storage">
  </p>
  <p><em>Spend less time searching for tools and more time getting work done.</em></p>
</div>

---

## Overview

**LogMe96** is a Google Chrome extension built on **Manifest V3**. It brings a curated catalog of 300 online services into one full-page dashboard, together with practical tools for organizing everyday browsing: instant search, category filters, favorites, recently used services, custom shortcuts, collections, and coordinated multi-window workflows.

Instead of keeping dozens of scattered bookmarks, users can find and arrange their frequently used services in one customizable interface. Clicking the extension icon opens the dashboard in a new Chrome tab, providing more room to search, organize, and work with multiple services.

> **Important:** LogMe96 organizes and opens service URLs. It does not automate sign-in, store passwords, create browser profiles, or provide arbitrary independent login sessions.

## Why LogMe96?

| Benefit | What it provides |
|---|---|
| **Centralized access** | An integrated catalog of 300 online services organized into 20 categories. |
| **Faster navigation** | Search by service name or domain, category filters, and keyboard shortcuts. |
| **Context-based organization** | Favorites, recent services, custom collections, and custom ordering. |
| **Flexible workflows** | Compare two services or open one service in two to four Chrome windows. |
| **Personalization** | Custom HTTPS shortcuts, colors, monograms, themes, and layouts. |
| **Portability** | Export and restore user preferences through a local JSON backup. |
| **International interface** | English, Portuguese, Spanish, German, and French. |
| **Local-first design** | User preferences are stored locally; no proprietary backend or integrated analytics are included. |

## Feature overview

### 1. A catalog of 300 online services

The built-in catalog is shipped in `services.json`. Each record contains an ID, display name, category, domain, and destination URL. The 300 entries are distributed across 20 categories:

| Category | Entries | Category | Entries |
|---|---:|---|---:|
| Artificial intelligence (`ai`) | 35 | Streaming (`streaming`) | 30 |
| ERP (`erp`) | 25 | Meta social services (`social_meta`) | 20 |
| Office (`office`) | 20 | Development (`development`) | 18 |
| Productivity (`productivity`) | 16 | Meetings (`meetings`) | 15 |
| Google (`google`) | 12 | Social networks (`social`) | 12 |
| CRM (`crm`) | 12 | Microsoft (`microsoft`) | 10 |
| Cloud (`cloud`) | 10 | Design (`design`) | 10 |
| Finance (`finance`) | 10 | Shopping (`shopping`) | 10 |
| Education (`education`) | 10 | Cloud development (`cloud_dev`) | 10 |
| Marketing (`marketing`) | 8 | Travel (`travel`) | 7 |

The catalog is bundled with the extension. User-created shortcuts are stored separately in local preferences and are not added to the bundled catalog file.

### 2. Search, filters, and discovery

- Search services by name or domain.
- Combine text search with category filters.
- Narrow the results to favorites, recently used services, or custom shortcuts.
- Use collections to focus on a particular project, client, team, or workflow.
- The displayed service list updates as filters and search terms change.

**Keyboard shortcuts:** press `/` or `Ctrl/⌘ + K` to focus the search field.

### 3. Favorites and recent services

Mark frequently used services as favorites and quickly revisit recent destinations. The recent-services list stores up to 12 service IDs. These preferences are saved locally through Chrome storage.

### 4. Custom collections

Create collections to group services by project, role, client, or routine — for example, *Marketing*, *Development*, *Clients*, or *Daily operations*.

You can:

1. Create a collection and give it a name.
2. Select the collection to filter the catalog.
3. Add or remove services using the member-editing mode.
4. Rename or delete a collection.
5. Open the active services in a new Chrome window, with each service opened as a tab.

The current version supports up to 100 collections. Each collection stores the IDs of its associated services.

### 5. Custom shortcuts

Add internal tools, client dashboards, or services that are not part of the built-in catalog. Each custom shortcut supports:

- A name of up to 60 characters.
- An HTTPS destination URL (up to 2,048 characters in the input field).
- A visual monogram of up to four characters.
- A custom card color.

Shortcuts can be edited or deleted. The extension validates the destination URL, rejects protocols other than HTTPS, rejects URLs containing embedded usernames or passwords, and checks for duplicate normalized addresses.

### 6. Interface and visual organization

Adapt the dashboard to your workflow:

- **Dark and light themes** for different viewing preferences.
- **Comfortable grid** for larger service cards.
- **Compact grid** to display more items at once.
- **List layout** for a single-column browsing experience.
- **Custom ordering** to move shortcuts up or down and preserve the chosen order locally.
- **Visibility management** to hide shortcuts that are not currently needed and restore them later.

### 7. Comparison and multi-window workflows

LogMe96 provides three window-opening workflows:

| Mode | Behavior | Suggested use |
|---|---|---|
| **Compare 2** | Opens two selected services in separate normal Chrome windows, positioned side by side when screen dimensions allow. | Compare dashboards, references, or tools. |
| **2 Accounts** | Opens the same service once in a normal window and once in an incognito window. | Use a normal browsing session alongside an incognito session. |
| **Open 2–4 Windows** | Opens the same URL in two, three, or four normal Chrome windows arranged in two columns. | View the same dashboard in multiple windows. |

**Session limitation:** normal windows belonging to the same Chrome profile share the profile's cookies and session data. Incognito windows share the same incognito session with one another. Therefore, opening four windows does **not** create four independent accounts. The **2 Accounts** mode requires the user to enable **Allow in incognito** for LogMe96 in Chrome's extension details (`chrome://extensions`).

For genuinely separate login sessions, use separate Chrome profiles or different browsers. LogMe96 does not launch another browser by itself. An optional Native Messaging integration could be developed separately, but it would require a locally installed and registered native host, as well as the `nativeMessaging` permission. That component is **not** included in this package. See the [Chrome Native Messaging documentation](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging).

### 8. Local backup and restore

**Export backup** downloads a local JSON file containing user preferences and organization data, including language, theme, layout, favorites, recent services, custom shortcuts, visibility settings, collections, and service order.

**Import backup** accepts the LogMe96 backup format, validates the file and its data, enforces a 2 MB size limit, and replaces the currently saved preferences after confirmation. The built-in catalog of 300 services is already included in the extension package and is not duplicated in the backup.

LogMe96 does not save or export passwords. During backup export, query parameters and URL fragments with commonly used credential, token, or key names are removed. Do not put secrets in URLs — especially in the URL path. Use Chrome Password Manager for credentials.

## Privacy and permissions

LogMe96 is designed around local preference storage:

- The manifest declares only the `storage` permission.
- User preferences and organization data are saved using `chrome.storage.local`.
- The extension does not implement password storage, credential reading or autofill, access to website cookies, or reading the content of third-party pages.
- This package does not include a proprietary backend, integrated analytics, or telemetry.
- Sign-in takes place directly on each destination website. LogMe96 does not automate provider authentication.

For a detailed scope statement, see [`docs/SECURITY.md`](docs/SECURITY.md).

## Installation

This release is not published on the Chrome Web Store. Install it manually as an unpacked extension:

1. Download or clone this repository and extract the ZIP if needed.
2. Open `chrome://extensions` in Google Chrome.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the `LogMe96` folder — the folder containing `manifest.json`.
6. Pin the LogMe96 icon to the Chrome toolbar. Click it to open the dashboard in a new tab.

To update an unpacked installation, replace the existing extension files with the new release files and click **Reload** on the extension card at `chrome://extensions`.

## Project structure

```text
LogMe96/
├── manifest.json          # Manifest V3 metadata, permissions, icons, action
├── service-worker.js      # Opens the full dashboard when the action is clicked
├── dashboard.html         # Full-page dashboard markup
├── dashboard.css         # Dashboard layout and responsive page styles
├── popup.js              # Application logic, state, storage, and window workflows
├── popup.css             # Shared interface styles
├── i18n.js                # UI strings and category names in five languages
├── services.json          # Built-in catalog of 300 services
├── icons/                 # PNG icons (16, 32, 48, and 128 px)
├── README.md              # Project overview and installation guide
├── CHANGELOG.md           # Release history
└── docs/
    ├── USER_GUIDE.md      # Step-by-step user instructions
    ├── ARCHITECTURE.md    # Components, data model, and technical flows
    └── SECURITY.md        # Privacy and security scope
```

## Technical notes

- **Platform:** Google Chrome extension.
- **Extension standard:** Manifest V3.
- **Version:** `1.5.0`.
- **Implementation:** HTML, CSS, JavaScript, and JSON.
- **Declared permission:** `storage`.
- **Persistence:** `chrome.storage.local`.
- **Background component:** `service-worker.js`.
- **Build step:** no build pipeline is declared in this distribution; the extension files are loaded directly by Chrome.

## Known limitations

- The extension opens third-party websites; their names, URLs, availability, and sign-in processes may change independently.
- Sign-in and authentication are not automated.
- Multiple normal windows in the same Chrome profile do not provide isolated account sessions.
- The package does not create browser profiles or launch separate browsers.
- Native Messaging is not included.
- This release has not been published on the Chrome Web Store.
- The package's validation notes do not claim that third-party authentication flows, Chrome Web Store publication, or screen-reader testing were completed.

## Documentation

| Document | Description |
|---|---|
| [User Guide](docs/USER_GUIDE.md) | Installation, search, shortcuts, collections, window modes, and backups. |
| [Architecture](docs/ARCHITECTURE.md) | Extension components, storage keys, validation rules, and data flows. |
| [Security & Privacy](docs/SECURITY.md) | Permissions, data handling, URL validation, backups, and limitations. |
| [Changelog](CHANGELOG.md) | Changes and validation notes for version 1.5.0. |

## Validation notes for this release

The source package's release notes report checks for JavaScript syntax, manifest and catalog JSON validity, 300 unique service IDs, category and language data, and correspondence between JavaScript selectors and HTML IDs. They also report automated exercises using mocked Chrome APIs for backup/import, invalid backup rejection, URL parameter filtering, custom shortcut editing, collection membership and opening, reordering, and creation of four normal windows.

Mocked API tests do not replace installation and testing in a real Chrome environment. Authentication on third-party services and Chrome Web Store publication are outside the scope of those recorded checks.

## Contributing

Contributions should preserve stable service IDs, validate destination URLs, keep interface translations synchronized across all five supported languages, and maintain the principle of minimal declared permissions. When changing the backup schema or window workflows, update the documentation and test valid, invalid, and legacy data paths.

Before submitting a change, review the relevant files and describe the behavior that was tested. Do not add remote data collection, analytics, or new permissions without an explicit privacy and security review.

## License

No license file was included in the supplied source package. Unless the repository owner adds a license, the code should not be assumed to be available for unrestricted reuse, modification, or redistribution.
