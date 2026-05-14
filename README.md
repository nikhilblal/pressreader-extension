# PressReader Lookup

One-click PressReader search for online news articles.

PressReader Lookup is a local Chrome/Chromium extension for people who already have PressReader access through a public library, university, or institution. Open a news article, click the extension button, and it searches PressReader for the article title.

## Demo

![PressReader Lookup demo](./demo.gif)
![PressReader Lookup demo](./demo.mov)

If the animation does not play on your browser, open [demo.mov](./demo.mov).

## What It Does

- Reads the headline from the article page.
- Removes common publisher suffixes like `| The Economist` or ` - NYTimes`.
- Opens PressReader search with the cleaned headline.
- Closes PressReader's recurring access popup so you stay on the search page.

No tracking, analytics, external APIs, or remote code.

## Library Login Required

This extension does not bypass authentication. It assumes your PressReader library access already works.

Before using it:

1. Open PressReader manually.
2. Sign in through **Libraries & Groups**.
3. Choose your library or institution.
4. Log in with your library card and PIN.
5. Confirm you can read articles normally.

If the extension stops working later, your PressReader library session may have expired. Sign in through your library again and retry.

## Install

```bash
git clone git@github.com:nikhilblal/pressreader-extension.git
cd pressreader-extension
```

Then:

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder.
5. Pin **PressReader Lookup** to your toolbar.

Works in Chrome, Brave, Edge, and other Chromium browsers.

## Use

1. Open a news article.
2. Click the PressReader Lookup toolbar button.
3. A PressReader search tab opens automatically.
4. If PressReader shows its recurring popup, the extension closes it.

## Supported Sites

It should work on most news sites that publish normal headline metadata, including:

- The Economist
- New York Times
- Financial Times
- The Guardian
- Wall Street Journal

Search quality depends on whether PressReader indexes the matching article title.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `activeTab` | Reads the headline from the page you clicked on |
| `scripting` | Runs the headline reader and PressReader popup closer |

The extension does not request broad browsing-history access.

## Debugging

Debug logging is off by default. To enable it, change `DEBUG` to `true` in:

- `background.js`
- `gate.js`

Then inspect:

- the extension service worker logs for headline extraction
- the PressReader tab console for popup close behavior

## Disclaimer

This is a convenience tool for legitimate PressReader users and library-access workflows. It does not scrape protected content, bypass authentication, or modify PressReader services.
