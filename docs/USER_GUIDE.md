# LogMe96 User Guide

This guide explains the main workflows available in LogMe96 v1.5.0.

## 1. Open the dashboard

After installing the extension, pin the LogMe96 icon to the Chrome toolbar. Click the icon to open the full dashboard in a new tab.

## 2. Find a service

1. Type a service name or domain into the search field.
2. Alternatively, press `/` or `Ctrl/⌘ + K` to focus the search field.
3. Select a category to narrow the results.
4. Use **Favorites**, **Recent**, or **Custom** filters to focus the list further.
5. Select a service card or its open action to visit the destination website.

## 3. Add favorites and organize shortcuts

Mark frequently used services as favorites for quick access. To change the order of shortcuts, enable **Reorder** and use the move-up or move-down controls. Your chosen order is saved locally.

In **Manage shortcuts**, you can choose which services appear on the dashboard. Hiding a shortcut does not delete it; you can make it visible again in the management view.

## 4. Create a custom shortcut

1. Select **Add service**.
2. Enter a name.
3. Enter a destination URL beginning with `https://`.
4. Optionally choose a monogram of up to four characters and a card color.
5. Save the form.

To change a shortcut, use its edit action. To remove it, use the corresponding delete action.

**Security tip:** do not place passwords, access tokens, or API keys in URLs. LogMe96 is not a credential vault.

## 5. Create a collection

1. In the **Collections** area, select **New collection**.
2. Enter a name of up to 40 characters.
3. Select the new collection.
4. Enable **Edit members**.
5. Use the service-card actions to add or remove services.
6. Exit member-editing mode when finished.

To open a collection, select it and choose **Open collection**. The active services are opened as tabs in a new Chrome window.

## 6. Compare two services

1. Enable **Compare 2**.
2. Select two services.
3. Confirm the action.

Chrome opens two normal windows and positions them side by side when the available screen dimensions allow it.

## 7. Open one service in multiple windows

1. Enable **Open 2–4 Windows**.
2. Select a service.
3. Choose two, three, or four windows.
4. Confirm the action.

The windows are arranged in two columns. They belong to the same normal Chrome profile and share its browsing session.

## 8. Use 2 Accounts mode

This mode opens the same service once in a normal window and once in an incognito window. To enable it, open `chrome://extensions`, select **Details** for LogMe96, and turn on **Allow in incognito**.

This does not create two arbitrary independent sessions: the normal window uses the normal Chrome profile session, and all incognito windows share the same incognito session.

## 9. Export and import your settings

- **Export backup:** downloads a JSON file containing preferences, favorites, recent services, custom shortcuts, visibility settings, collections, and service order.
- **Import backup:** validates the file and replaces the currently saved preferences after confirmation.

The file must be no larger than 2 MB and must use the LogMe96 backup format. The built-in 300-service catalog is not included in the backup because it is bundled with the extension. Export your current settings before importing another backup if you may need to restore them.

## 10. Change the appearance and language

Use the controls in the dashboard to select:

- **Dark** or **light** theme.
- **Grid**, **compact**, or **list** layout.
- **English**, **Portuguese**, **Spanish**, **German**, or **French** interface language.

Your preferences are saved locally.

## Frequently asked questions

### Does LogMe96 store my passwords?

No. The extension does not read, store, fill in, or transmit passwords. Use Chrome Password Manager for credentials.

### Can I open four different accounts at the same time?

Not simply by opening four normal windows. Normal windows in the same Chrome profile share the same profile and session. For separate accounts, use different Chrome profiles or separate browsers.

### Does 2 Accounts mode open two independent sessions?

It opens one normal window and one incognito window. The incognito session is separate from the normal profile session, but all incognito windows share the same incognito session.

### Does the backup include all 300 built-in services?

No. The built-in catalog is included in the extension package. A backup contains user preferences and organization data, not a duplicate of the catalog.

### Does LogMe96 work without an internet connection?

The dashboard and locally stored preferences may load, but third-party websites require an internet connection to be accessed and used.

### Is LogMe96 available in the Chrome Web Store?

The supplied v1.5.0 package is not published in the Chrome Web Store. It can be installed manually as an unpacked extension through Chrome Developer mode.
