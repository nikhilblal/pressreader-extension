"use strict";

const DEBUG = false;

function debugLog(...args) {
  if (DEBUG) {
    console.debug("[PressReader Lookup]", ...args);
  }
}

function extractBestTitle() {
  const metaContent = (selector) => {
    const element = document.querySelector(selector);
    return element?.getAttribute("content")?.trim() || "";
  };

  const heading = document.querySelector("h1")?.innerText?.trim() || "";

  const candidates = [
    metaContent('meta[property="og:title"]'),
    metaContent('meta[name="og:title"]'),
    metaContent('meta[name="twitter:title"]'),
    metaContent('meta[property="twitter:title"]'),
    metaContent('meta[name="citation_title"]'),
    metaContent('meta[property="citation_title"]'),
    heading,
    document.title?.trim() || ""
  ];

  return candidates.find((title) => title.length > 0) || "";
}

function normalizeTitle(title) {
  return String(title || "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanTitle(title) {
  const normalized = normalizeTitle(title);
  if (!normalized) {
    return "";
  }

  const pipeIndex = normalized.lastIndexOf("|");
  if (pipeIndex > -1) {
    const titleBeforePipeSuffix = normalized.slice(0, pipeIndex).trim();
    return titleBeforePipeSuffix || normalized;
  }

  const dashSeparators = [" - ", " – ", " — "];
  let lastDashIndex = -1;

  for (const separator of dashSeparators) {
    const index = normalized.lastIndexOf(separator);
    if (index > lastDashIndex) {
      lastDashIndex = index;
    }
  }

  if (lastDashIndex === -1) {
    return normalized;
  }

  const titleBeforeSuffix = normalized.slice(0, lastDashIndex).trim();
  return titleBeforeSuffix || normalized;
}

function buildPressReaderSearchUrl(cleanedTitle) {
  const url = new URL("https://www.pressreader.com/search");
  url.searchParams.set("query", cleanedTitle);
  return url.href;
}

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id) {
    debugLog("No active tab ID was available.");
    return;
  }

  try {
    const [injectionResult] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: extractBestTitle
    });

    const extractedTitle = normalizeTitle(injectionResult?.result);
    const cleanedTitle = cleanTitle(extractedTitle);

    debugLog("Extracted title:", extractedTitle);
    debugLog("Cleaned title:", cleanedTitle);

    if (!cleanedTitle) {
      debugLog("No usable title found on the active page.");
      return;
    }

    const searchUrl = buildPressReaderSearchUrl(cleanedTitle);
    debugLog("Opening PressReader search URL:", searchUrl);

    await chrome.tabs.create({ url: searchUrl, active: true });
  } catch (error) {
    debugLog("Unable to extract a title from the active tab:", error);
  }
});
