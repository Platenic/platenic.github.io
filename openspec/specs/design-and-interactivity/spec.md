# Capability: design-and-interactivity

## Purpose
Generates the PlatenicDesignSystem-aligned stylesheet (`styles.css`) supporting dark-default and light themes, responsive glass surfaces, accessibility primitives, and the zero-dependency progressive-enhancement client script (`site.js`) for platform filtering, theme persistence, mobile navigation, and email copy feedback.

### Targets
- `@generate` `src/site/styles.mjs`
- `@generate` `src/site/client.mjs`
- `@test` `tests/design-and-interactivity.test.mjs`

## Requirements

### Requirement: [UI-001] PlatenicDesignSystem CSS Tokens and Themes
`src/site/styles.mjs` SHALL export a deeply frozen `DESIGN_TOKENS` object matching `PlatenicDesignSystem` values and `renderStylesheet()` emitting CSS with dark-default and light themes, translucent glass surfaces, hairline borders, Apple system fonts, `tabular-nums`, `:focus-visible` rings, responsive breakpoints, and reduced-motion support.

#### Scenario: Exact design tokens and theme rules are emitted
- **WHEN** `DESIGN_TOKENS` and `renderStylesheet()` are inspected
- **THEN** `Object.isFrozen(DESIGN_TOKENS)` is `true` and `DESIGN_TOKENS.colors` equals `{ accent: "#00ccf0", success: "#30d158", warning: "#ff9f0a", destructive: "#ff453a" }`
- **AND** `DESIGN_TOKENS.spacing` equals `{ xxs: 4, xs: 6, sm: 8, md: 12, lg: 16, xl: 24 }`
- **AND** `DESIGN_TOKENS.radii` equals `{ chip: 10, banner: 12, card: 16, modal: 22 }`
- **AND** `DESIGN_TOKENS.metrics.minimumTouchTarget === 44`
- **AND** the stylesheet includes `#00ccf0`, `#30d158`, `#ff9f0a`, `#ff453a`, `44px`, `[data-theme="dark"]`, `[data-theme="light"]`, `prefers-color-scheme: light` (scoped to `:root:not([data-theme="dark"])`), `backdrop-filter`, `focus-visible`, `tabular-nums`, `.manual-layout`, `.manual-toc`, `.manual-media-frame`, `.manual-video`, `.settings-table`, `@media (max-width:`, and `prefers-reduced-motion: reduce`

### Requirement: [UI-002] Portfolio Platform Filter and Theme Persistence Script
`src/site/client.mjs` SHALL export `renderClientScript()` returning a zero-dependency IIFE that wires `[data-filter-platform]` buttons to filter `[data-app-card]` elements with live `[data-filter-status]` counts (no-op if absent), and wires `[data-theme-toggle]` to toggle `document.documentElement.dataset.theme` and persist it under `localStorage["platenic.theme"]`.

#### Scenario: Filter buttons toggle card visibility, aria-pressed, and live status count
- **WHEN** the script runs against a DOM containing filter buttons (`all`, `ios`, `macos`), two `[data-app-card]` elements (`ios` and `macos`), and `[data-filter-status]`, and the user clicks the `ios` button then the `all` button
- **THEN** after clicking `ios`, only the `ios` card has `hidden === false`, the `macos` card has `hidden === true`, the `ios` button has `aria-pressed === "true"`, the others have `"false"`, and `[data-filter-status]` text is `"Showing 1 app"`
- **AND** after clicking `all`, both cards have `hidden === false` and `[data-filter-status]` text is `"Showing 2 apps"`

#### Scenario: Theme toggle persists preference under platenic.theme
- **WHEN** the script runs with initial `document.documentElement.dataset.theme = "dark"` and the user clicks `[data-theme-toggle]` twice
- **THEN** the first click sets `dataset.theme = "light"`, writes `localStorage["platenic.theme"] = "light"`, sets `aria-pressed = "true"`, and updates `aria-label`
- **AND** the second click sets `dataset.theme = "dark"`, writes `localStorage["platenic.theme"] = "dark"`, and sets `aria-pressed = "false"`
- **AND** storage write errors are silently caught without throwing

### Requirement: [UI-003] Accessible Navigation Drawer and Email Copy Feedback
The script returned by `renderClientScript()` SHALL wire `[data-nav-toggle]` and `[data-nav-menu]` for open/close toggling with `aria-expanded` and `Escape`-key dismissal, and SHALL wire `[data-copy-email]` buttons to copy addresses via `navigator.clipboard.writeText` with transient `"Copied"` feedback.

#### Scenario: Mobile navigation drawer opens on toggle and closes on Escape
- **WHEN** the user clicks `[data-nav-toggle]` and then dispatches a `keydown` event with `key: "Escape"`
- **THEN** clicking opens the menu (`data-open === "true"`, `aria-expanded === "true"`)
- **AND** pressing `Escape` closes the menu (`data-open === "false"`, `aria-expanded === "false"`)

#### Scenario: Email copy button invokes Clipboard API and updates status text
- **WHEN** the user clicks a button with `data-copy-email="support@platenic.com"` in an environment providing `navigator.clipboard.writeText`
- **THEN** `navigator.clipboard.writeText` is called with `"support@platenic.com"`
- **AND** the button displays `"Copied"` text and updates `[data-copy-feedback]` (if present) after the clipboard promise resolves

### Requirement: [UI-004] Reduced-Motion Manual Video Playback
The script returned by `renderClientScript()` SHALL check `window.matchMedia("(prefers-reduced-motion: reduce)")` and pause every `[data-manual-video]` element while removing its `autoplay` attribute when reduced motion is preferred.

#### Scenario: Manual videos pause automatically under prefers-reduced-motion
- **WHEN** the script runs with `matchMedia` reporting `matches === true` for `(prefers-reduced-motion: reduce)` and a `[data-manual-video]` element is present
- **THEN** `video.pause()` is called and `video.removeAttribute("autoplay")` is invoked
- **AND** when `matches === false` or `matchMedia` is absent, `video.pause()` is not called
