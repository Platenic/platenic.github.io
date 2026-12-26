// GENERATED FROM SPEC: openspec/specs/design-and-interactivity/spec.md — DO NOT EDIT MANUALLY
import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { renderClientScript } from "../src/site/client.mjs";
import { DESIGN_TOKENS, renderStylesheet } from "../src/site/styles.mjs";

test("[UI-001] DESIGN_TOKENS and stylesheet match PlatenicDesignSystem values and themes", () => {
  assert.equal(Object.isFrozen(DESIGN_TOKENS), true);
  assert.deepEqual(DESIGN_TOKENS.colors, {
    accent: "#00ccf0",
    success: "#30d158",
    warning: "#ff9f0a",
    destructive: "#ff453a",
  });
  assert.deepEqual(DESIGN_TOKENS.spacing, {
    xxs: 4,
    xs: 6,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  });
  assert.deepEqual(DESIGN_TOKENS.radii, {
    chip: 10,
    banner: 12,
    card: 16,
    modal: 22,
  });
  assert.equal(DESIGN_TOKENS.metrics.minimumTouchTarget, 44);

  const css = renderStylesheet();
  for (const token of [
    "#00ccf0",
    "#30d158",
    "#ff9f0a",
    "#ff453a",
    "44px",
    '[data-theme="dark"]',
    '[data-theme="light"]',
    "prefers-color-scheme: light",
    ':root:not([data-theme="dark"])',
    "backdrop-filter",
    "focus-visible",
    "tabular-nums",
    ".manual-layout",
    ".manual-toc",
    ".manual-media-frame",
    ".manual-video",
    ".settings-table",
    "@media (max-width:",
    "prefers-reduced-motion: reduce",
  ]) {
    assert.ok(css.includes(token), `Stylesheet missing expected token: ${token}`);
  }
});

function createMockElement(attrs = {}, textContent = "") {
  const listeners = new Map();
  const attrMap = new Map(Object.entries(attrs));
  return {
    hidden: false,
    textContent,
    parentElement: null,
    dataset: {},
    setAttribute(name, value) {
      attrMap.set(name, String(value));
    },
    getAttribute(name) {
      return attrMap.has(name) ? attrMap.get(name) : null;
    },
    querySelector() {
      return null;
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) {
        listeners.set(type, []);
      }
      listeners.get(type).push(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of listeners.get(type) ?? []) {
        fn(event);
      }
    },
  };
}

function runClientInMockDom(selectors, options = {}) {
  const storage = new Map();
  const docListeners = new Map();
  const clipboardWrites = [];
  const documentElement = { dataset: { theme: options.initialTheme ?? "dark" } };

  const document = {
    documentElement,
    querySelector(sel) {
      const val = selectors[sel];
      return Array.isArray(val) ? val[0] ?? null : val ?? null;
    },
    querySelectorAll(sel) {
      const val = selectors[sel];
      if (!val) return [];
      return Array.isArray(val) ? val : [val];
    },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) {
        docListeners.set(type, []);
      }
      docListeners.get(type).push(fn);
    },
  };

  const sandbox = {
    document,
    navigator: {
      clipboard: {
        writeText(text) {
          clipboardWrites.push(text);
          return Promise.resolve();
        },
      },
    },
    localStorage: {
      setItem(k, v) {
        if (options.throwOnStorageWrite) {
          throw new Error("QuotaExceededError");
        }
        storage.set(k, String(v));
      },
      getItem(k) {
        return storage.has(k) ? storage.get(k) : null;
      },
    },
    setTimeout(fn) {
      if (options.runTimeouts) {
        fn();
      }
      return 1;
    },
    matchMedia:
      options.reducedMotion === undefined
        ? undefined
        : (query) => ({
            matches: query === "(prefers-reduced-motion: reduce)" && options.reducedMotion === true,
          }),
    Promise,
  };
  sandbox.window = sandbox;

  const script = renderClientScript();
  vm.runInNewContext(script, sandbox);

  return {
    documentElement,
    storage,
    clipboardWrites,
    dispatchDoc(type, event) {
      for (const fn of docListeners.get(type) ?? []) {
        fn(event);
      }
    },
  };
}

test("[UI-002] Platform filters and theme toggle work with persistence", () => {
  const btnAll = createMockElement({ "data-filter-platform": "all", "aria-pressed": "true" }, "All");
  const btnIos = createMockElement({ "data-filter-platform": "ios", "aria-pressed": "false" }, "iOS");
  const btnMac = createMockElement({ "data-filter-platform": "macos", "aria-pressed": "false" }, "macOS");
  const cardIos = createMockElement({ "data-platform": "ios" });
  const cardMac = createMockElement({ "data-platform": "macos" });
  const statusEl = createMockElement({}, "");
  const themeBtn = createMockElement({ "aria-pressed": "false" });
  const themeLabel = createMockElement({}, "Dark");
  themeBtn.querySelector = (sel) => (sel === "[data-theme-label]" ? themeLabel : null);

  const env = runClientInMockDom({
    "[data-filter-platform]": [btnAll, btnIos, btnMac],
    "[data-app-card]": [cardIos, cardMac],
    "[data-filter-status]": statusEl,
    "[data-theme-toggle]": themeBtn,
  });

  btnIos.dispatch("click");
  assert.equal(cardIos.hidden, false);
  assert.equal(cardMac.hidden, true);
  assert.equal(btnIos.getAttribute("aria-pressed"), "true");
  assert.equal(btnAll.getAttribute("aria-pressed"), "false");
  assert.equal(btnMac.getAttribute("aria-pressed"), "false");
  assert.equal(statusEl.textContent, "Showing 1 app");

  btnAll.dispatch("click");
  assert.equal(cardIos.hidden, false);
  assert.equal(cardMac.hidden, false);
  assert.equal(statusEl.textContent, "Showing 2 apps");

  themeBtn.dispatch("click");
  assert.equal(env.documentElement.dataset.theme, "light");
  assert.equal(env.storage.get("platenic.theme"), "light");
  assert.equal(themeBtn.getAttribute("aria-pressed"), "true");
  assert.equal(themeBtn.getAttribute("aria-label"), "Switch to dark theme");
  assert.equal(themeLabel.textContent, "Light");

  themeBtn.dispatch("click");
  assert.equal(env.documentElement.dataset.theme, "dark");
  assert.equal(env.storage.get("platenic.theme"), "dark");
  assert.equal(themeBtn.getAttribute("aria-pressed"), "false");
  assert.equal(themeBtn.getAttribute("aria-label"), "Switch to light theme");
  assert.equal(themeLabel.textContent, "Dark");

  // Absent filter controls are a no-op and storage write errors do not throw
  const errThemeBtn = createMockElement({ "aria-pressed": "false" });
  const errEnv = runClientInMockDom(
    { "[data-theme-toggle]": errThemeBtn },
    { throwOnStorageWrite: true }
  );
  assert.doesNotThrow(() => errThemeBtn.dispatch("click"));
  assert.equal(errEnv.documentElement.dataset.theme, "light");
});

test("[UI-003] Mobile nav drawer handles toggle/Escape and copy email updates UI", async () => {
  const navToggle = createMockElement({ "aria-expanded": "false" }, "Menu");
  const navMenu = createMockElement({ "data-open": "false" });
  const copyBtn = createMockElement({ "data-copy-email": "support@platenic.com" }, "Copy Email");
  const feedbackEl = createMockElement({}, "");
  copyBtn.parentElement = {
    querySelector: (sel) => (sel === "[data-copy-feedback]" ? feedbackEl : null),
  };

  const env = runClientInMockDom({
    "[data-nav-toggle]": navToggle,
    "[data-nav-menu]": navMenu,
    "[data-copy-email]": [copyBtn],
  });

  navToggle.dispatch("click");
  assert.equal(navMenu.getAttribute("data-open"), "true");
  assert.equal(navToggle.getAttribute("aria-expanded"), "true");

  env.dispatchDoc("keydown", { key: "Escape" });
  assert.equal(navMenu.getAttribute("data-open"), "false");
  assert.equal(navToggle.getAttribute("aria-expanded"), "false");

  copyBtn.dispatch("click");
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(env.clipboardWrites, ["support@platenic.com"]);
  assert.equal(copyBtn.textContent, "Copied");
  assert.equal(feedbackEl.textContent, "Copied support@platenic.com");
});

test("[UI-004] Manual videos pause automatically under prefers-reduced-motion", () => {
  function makeMockVideo() {
    let paused = 0;
    const removed = [];
    return {
      get paused() {
        return paused;
      },
      removed,
      pause() {
        paused += 1;
      },
      removeAttribute(attr) {
        removed.push(attr);
      },
    };
  }

  const reducedVideo = makeMockVideo();
  runClientInMockDom({ "[data-manual-video]": [reducedVideo] }, { reducedMotion: true });
  assert.equal(reducedVideo.paused, 1);
  assert.deepEqual(reducedVideo.removed, ["autoplay"]);

  const normalVideo = makeMockVideo();
  runClientInMockDom({ "[data-manual-video]": [normalVideo] }, { reducedMotion: false });
  assert.equal(normalVideo.paused, 0);
  assert.deepEqual(normalVideo.removed, []);

  const noMatchMediaVideo = makeMockVideo();
  runClientInMockDom({ "[data-manual-video]": [noMatchMediaVideo] });
  assert.equal(noMatchMediaVideo.paused, 0);
  assert.deepEqual(noMatchMediaVideo.removed, []);
});
