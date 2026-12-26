// GENERATED FROM SPEC: openspec/specs/design-and-interactivity/spec.md — DO NOT EDIT MANUALLY

export function renderClientScript() {
  return `// GENERATED FROM SPEC: openspec/specs/design-and-interactivity/spec.md — DO NOT EDIT MANUALLY
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "platenic.theme";

  function applyTheme(theme, toggleButton) {
    var resolved = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = resolved;
    if (toggleButton) {
      var isLight = resolved === "light";
      toggleButton.setAttribute("aria-pressed", isLight ? "true" : "false");
      toggleButton.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
      var labelEl = toggleButton.querySelector("[data-theme-label]");
      if (labelEl) {
        labelEl.textContent = isLight ? "Light" : "Dark";
      }
    }
  }

  function initThemeToggle() {
    var toggleButton = document.querySelector("[data-theme-toggle]");
    var initial = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    applyTheme(initial, toggleButton);
    if (!toggleButton) {
      return;
    }
    toggleButton.addEventListener("click", function () {
      var current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      var next = current === "light" ? "dark" : "light";
      applyTheme(next, toggleButton);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_err) {
        // Ignore storage errors (private mode, disabled storage).
      }
    });
  }

  function initPlatformFilters() {
    var buttons = Array.prototype.slice.call(
      document.querySelectorAll("[data-filter-platform]")
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("[data-app-card]")
    );
    var statusEl = document.querySelector("[data-filter-status]");
    if (buttons.length === 0 || cards.length === 0) {
      return;
    }

    function selectPlatform(platform) {
      var normalized = String(platform || "all").toLowerCase();
      var visibleCount = 0;

      buttons.forEach(function (btn) {
        var btnPlatform = String(btn.getAttribute("data-filter-platform") || "").toLowerCase();
        btn.setAttribute("aria-pressed", btnPlatform === normalized ? "true" : "false");
      });

      cards.forEach(function (card) {
        var cardPlatform = String(card.getAttribute("data-platform") || "").toLowerCase();
        var visible = normalized === "all" || cardPlatform === normalized;
        card.hidden = !visible;
        if (visible) {
          visibleCount += 1;
        }
      });

      if (statusEl) {
        statusEl.textContent =
          "Showing " + visibleCount + (visibleCount === 1 ? " app" : " apps");
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectPlatform(btn.getAttribute("data-filter-platform"));
      });
    });

    selectPlatform("all");
  }

  function initNavDrawer() {
    var navToggle = document.querySelector("[data-nav-toggle]");
    var navMenu = document.querySelector("[data-nav-menu]");
    if (!navToggle || !navMenu) {
      return;
    }

    function setOpen(isOpen) {
      navMenu.setAttribute("data-open", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    navToggle.addEventListener("click", function () {
      var currentlyOpen = navMenu.getAttribute("data-open") === "true";
      setOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });
  }

  function initCopyEmailButtons() {
    var buttons = Array.prototype.slice.call(
      document.querySelectorAll("[data-copy-email]")
    );
    buttons.forEach(function (button) {
      var originalText = button.textContent;
      button.addEventListener("click", function () {
        var email = button.getAttribute("data-copy-email") || "";
        if (!email || !navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
          return;
        }
        Promise.resolve(navigator.clipboard.writeText(email))
          .then(function () {
            button.textContent = "Copied";
            var feedback = button.parentElement
              ? button.parentElement.querySelector("[data-copy-feedback]")
              : null;
            if (feedback) {
              feedback.textContent = "Copied " + email;
            }
            window.setTimeout(function () {
              button.textContent = originalText;
              if (feedback) {
                feedback.textContent = "";
              }
            }, 2000);
          })
          .catch(function () {
            // Clipboard permission denied; leave original text untouched.
          });
      });
    });
  }

  function initManualVideos() {
    if (typeof window.matchMedia !== "function") {
      return;
    }
    var mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery || !mediaQuery.matches) {
      return;
    }
    var videos = Array.prototype.slice.call(
      document.querySelectorAll("[data-manual-video]")
    );
    videos.forEach(function (video) {
      if (typeof video.removeAttribute === "function") {
        video.removeAttribute("autoplay");
      }
      if (typeof video.pause === "function") {
        video.pause();
      }
    });
  }

  initThemeToggle();
  initPlatformFilters();
  initNavDrawer();
  initCopyEmailButtons();
  initManualVideos();
})();
`;
}
