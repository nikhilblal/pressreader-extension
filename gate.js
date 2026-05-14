"use strict";

(() => {
  const DEBUG = false;
  const POLL_INTERVAL_MS = 250;
  const MAX_POLL_MS = 15000;
  const ACTION_DELAY_MS = 100;
  const GUARD_KEY = "__pressReaderLookupCloseFlowStarted";

  function log(...args) {
    if (!DEBUG) {
      return;
    }

    console.log("[PressReader Lookup]", ...args);
  }

  function delayedClick(element, label, callback) {
    log(`Found ${label}. Clicking in ${ACTION_DELAY_MS / 1000} seconds.`, element);

    window.setTimeout(() => {
      if (!isVisible(element)) {
        log(`${label} is no longer visible; skipping click.`, element);
        callback?.(false);
        return;
      }

      log(`Clicking ${label}.`, element);
      element.click();
      callback?.(true);
    }, ACTION_DELAY_MS);
  }

  function isPressReaderPage(pathname) {
    return (
      (window.location.hostname === "www.pressreader.com" || window.location.hostname === "pressreader.com") &&
      window.location.pathname === pathname
    );
  }

  function isVisible(element) {
    if (!element) {
      return false;
    }

    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();

    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      style.opacity !== "0" &&
      rect.width > 0 &&
      rect.height > 0
    );
  }

  function normalizedText(element) {
    return element.textContent.trim().replace(/\s+/g, " ");
  }

  function findPopupCloseLink() {
    const closeLink = document.querySelector('a.alert-close[data-bind*="close"]');
    if (closeLink) {
      return closeLink;
    }

    const links = document.querySelectorAll("a.alert-close");

    for (const link of links) {
      if (normalizedText(link) === "Close") {
        return link;
      }
    }

    return null;
  }

  if (!isPressReaderPage("/search")) {
    return;
  }

  if (window[GUARD_KEY]) {
    log("Click flow already started for this page load.");
    return;
  }

  window[GUARD_KEY] = true;
  log("Content script active.", window.location.href);

  function startCloseFlow() {
    let closeScheduled = false;
    const startedAt = Date.now();

    log("Polling for PressReader popup close link on search page.", window.location.href);

    const intervalId = window.setInterval(() => {
      if (Date.now() - startedAt > MAX_POLL_MS) {
        log("Popup close polling timed out.");
        window.clearInterval(intervalId);
        return;
      }

      if (closeScheduled) {
        return;
      }

      const closeLink = findPopupCloseLink();
      if (!isVisible(closeLink)) {
        return;
      }

      closeScheduled = true;
      window.clearInterval(intervalId);
      delayedClick(closeLink, "popup close link");
    }, POLL_INTERVAL_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startCloseFlow, { once: true });
  } else {
    startCloseFlow();
  }
})();
