# Cursor MTD Usage Tracker

A Chrome browser extension that privately tracks and displays your Month-To-Date (MTD) usage on Cursor directly in your browser toolbar.

Example:
<img width="436" height="309" alt="image" src="https://github.com/user-attachments/assets/cdfbd0b1-feb8-49b2-83d1-a3f6f96dd3af" />


## Features

*   **Real-time Badge Display**: Shows your exact MTD usage (e.g., `$28.76`) directly on the extension icon.
*   **Exact Decimal Precision**: Formats your spend to two decimal places.
*   **Background Polling**: Automatically fetches the latest data in the background using your active Cursor session (no need to keep the dashboard open).
*   **Configurable Refresh Interval**: Adjust how often the extension checks for updates via the extension Options page (defaults to 15 minutes).

## Prerequisites

*   Google Chrome (or a Chromium-based browser).
*   You must be actively logged into [cursor.com](https://cursor.com) on your browser for the extension to fetch data securely.

## Installation Instructions (Developer Mode)

Since this extension is not currently published on the Chrome Web Store, you will need to load it manually as an "unpacked" extension.

1.  **Download the Extension Files**
    *   Ensure all extension files (`manifest.json`, `background.js`, `options.html`, `options.js`, and any icons) are placed together in a single folder on your computer (e.g., `cursor-mtd-extension`).

2.  **Open Chrome Extensions**
    *   Open Google Chrome.
    *   In the URL bar, navigate to: `chrome://extensions/`

3.  **Enable Developer Mode**
    *   In the top right corner of the Extensions page, toggle the **Developer mode** switch to the **ON** position.

4.  **Load the Unpacked Extension**
    *   Click the **Load unpacked** button that appears in the top left.
    *   Select the folder containing your extension files (e.g., `cursor-mtd-extension`) and click **Select**.

5.  **Pin the Extension**
    *   Click the puzzle piece icon (Extensions) in your Chrome toolbar.
    *   Find "Cursor MTD Usage Tracker" in the list and click the **Pin** icon to keep it visible in your toolbar. You should now see the badge update with your current usage!

## Configuration

To change the refresh interval:
1.  Right-click the extension icon in your toolbar.
2.  Select **Options**.
3.  Enter your preferred refresh interval in minutes and click Save.

## Privacy & Security

This extension runs completely locally in your browser. It uses your existing authenticated session cookies to query `https://cursor.com/api/usage-summary`. No data is ever sent to third-party servers.
