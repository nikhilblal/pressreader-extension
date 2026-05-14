# PressReader Lookup

One-click PressReader search for online news articles.

This Chrome/Chromium extension:

- extracts the current article headline
- cleans publisher suffixes
- opens PressReader search automatically
- closes recurring PressReader access popups

Designed for library-card-based PressReader access workflows.

## Features

- One-click "Open in PressReader"
- Smart title extraction from:
  - `og:title`
  - `twitter:title`
  - `citation_title`
  - `h1`
  - `document.title`
- Cleans noisy suffixes like:
  - `| The Economist`
  - ` - NYTimes`
  - ` — Financial Times`
- Automatically closes recurring PressReader access popups on the search page
- Minimal permissions
- No analytics
- No tracking
- No external services

## Important: Library Login Required

This extension assumes you already have working PressReader access through your public library or institution.

Before using the extension:

1. Open PressReader manually.
2. Click **Sign In**.
3. Click **Libraries & Groups**.
4. Select your library.
5. Log in with your library card and PIN.
6. Confirm you can read articles normally.

PressReader library sessions often expire every 48 hours to 30 days depending on the library system. If the extension suddenly stops working, re-authenticating through your library usually fixes it.

Many users already have valid library cards saved inside:

- Libby
- OverDrive
- local library apps

Those same library cards typically work with PressReader.

The extension does not bypass authentication. It only automates navigation and a repetitive popup close click.

## Installation

### Load Unpacked Extension

```bash
git clone git@github.com:nikhilblal/pressreader-extension.git
cd pressreader-extension
```

Then:

1. Open Chrome, Brave, Edge, or another Chromium browser.
2. Navigate to:

```text
chrome://extensions
```

3. Enable:

```text
Developer mode
```

4. Click:

```text
Load unpacked
```

5. Select the project folder.
6. Pin the extension to the toolbar.

## Usage

1. Open a news article.
2. Click the extension button.
3. PressReader search opens automatically with the cleaned title.
4. If PressReader shows its recurring access popup, the extension closes it and leaves you on the search page.

## Supported Sites

Works especially well on modern news sites that expose article titles through OpenGraph, Twitter Card, citation metadata, or a clear `h1`.

Examples:

- The Economist
- New York Times
- Financial Times
- The Guardian
- Wall Street Journal

Search quality depends on whether PressReader indexes the matching print article title.

## Permissions

| Permission | Purpose |
| --- | --- |
| `activeTab` | Temporarily read the clicked article page title |
| `scripting` | Inject the title extractor after clicking the toolbar button |

The extension does not request the broad `tabs` permission. Chrome allows extensions to open a tab with `chrome.tabs.create()` without that permission.

No browsing history collection. No telemetry. No remote code.

## How It Works

1. Extract the article title using the best available metadata.
2. Clean publisher suffixes after separators like `|`, ` - `, ` – `, and ` — `.
3. Open:

```text
https://www.pressreader.com/search?query=<encoded title>
```

4. On PressReader search pages, poll briefly for the popup close link:

```html
<a href="javascript:void(0);" class="alert-close" data-bind="click: $data.close">
  <span>Close</span>
</a>
```

5. Click the close link once, keeping the browser on the search results page.

## Known Limitations

- PressReader occasionally changes frontend markup.
- Library sessions periodically expire.
- Some publishers use different print vs. web headlines.
- Search quality depends on PressReader indexing.

## Debugging

Open:

```text
chrome://extensions
```

Then:

1. Enable Developer Mode.
2. Open the extension service worker logs for title extraction logs.
3. Open DevTools on the PressReader tab for popup close logs.

Debug logging is disabled by default. To enable it, change `DEBUG` to `true` in:

- `background.js`
- `gate.js`

Useful logs include:

- extracted title
- cleaned title
- search URL
- popup close link detected
- popup close link clicked

## Disclaimer

This project is an automation convenience tool for legitimate PressReader users and library-access workflows.

It does not bypass authentication, scrape protected content, or modify PressReader services.
