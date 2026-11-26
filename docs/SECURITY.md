# Security and Privacy

## Scope of this statement

This document describes the behavior represented by the supplied LogMe96 v1.5.0 package. It is not an independent security audit and does not assess the security, privacy, or availability of third-party websites opened by the extension.

## Data handled by the extension

LogMe96 uses `chrome.storage.local` to save user preferences and organization data, including:

- Interface language, theme, and layout.
- Favorite and recently used service IDs.
- Custom shortcuts.
- Shortcut visibility and custom ordering.
- User-created collections and their service IDs.
- The currently selected collection.

The built-in catalog of services is shipped in `services.json`.

## What the extension does not implement

The supplied package does not implement:

- Password storage.
- Credential reading or autofill.
- Access to cookies belonging to destination websites.
- Reading the content of third-party pages.
- Transmission of user preferences to a proprietary backend.
- Integrated analytics or telemetry.
- Automated sign-in to third-party providers.

The only permission declared in `manifest.json` is `storage`.

## Custom URL handling

Custom shortcuts accept HTTPS URLs only. URLs containing an embedded username or password are rejected.

When exporting a backup, the extension removes query parameters with common names associated with passwords, tokens, secrets, credentials, keys, and signatures. It also removes fragments containing recognized sensitive names.

This filtering can reduce accidental exposure, but it cannot guarantee that every possible secret or proprietary value will be detected. Do not put confidential information in any part of a URL, including its path.

## Backups

A backup is a local JSON file. It may contain custom shortcut URLs and user organization data. Protect exported backup files as you would any other personal or operational information.

Importing a backup replaces the current saved preferences after the user confirms the operation and the file passes validation. The built-in service catalog is not stored in the backup.

## Third-party authentication and browser sessions

Users sign in directly on the destination websites. Session behavior is controlled by Chrome's normal and incognito browsing contexts.

LogMe96 does not guarantee account isolation between normal windows belonging to the same Chrome profile. Normal windows share that profile's session. Incognito windows share the same incognito session with one another.

## Recommended practices

- Use Chrome Password Manager or another trusted password manager for credentials.
- Do not include passwords, tokens, API keys, or other secrets in URLs.
- Install the extension only from a source you trust.
- Review source code and changes before installing modified builds.
- Store exported backups in a protected location.
- Use separate browser profiles when genuinely independent login sessions are required.
- Review destination websites' own privacy and security practices independently.

## Reporting a vulnerability

Repository maintainers should configure an official private reporting channel before publishing a security contact address. If GitHub private vulnerability reporting is enabled for the repository, use that feature. Otherwise, contact the maintainer through an established private channel. Avoid posting exploitable details of an unpatched vulnerability in a public issue.
