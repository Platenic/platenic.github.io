# Capability: portfolio-catalog

## Purpose
Defines the single source of truth for Platenic company metadata, contact addresses, Apple application portfolio entries (**Ruler** and **Gauge**), lookup/filter helpers, and bespoke inline SVG brand marks, app icons, and product preview illustrations.

### Targets
- `@generate` `src/site/data.mjs`
- `@generate` `src/site/icons.mjs`
- `@test` `tests/portfolio-catalog.test.mjs`

## Requirements

### Requirement: [CAT-001] Site Configuration and Contact Metadata
`src/site/data.mjs` SHALL export a deeply frozen `SITE_CONFIG` object containing Platenic's `brandName`, `tagline`, `description`, `defaultOrigin`, `plannedCustomDomain`, `supportEmail`, `privacyEmail`, `githubUrl`, and `navLinks` (`Apps`, `Privacy`, `Support`).

#### Scenario: Site configuration exposes canonical Platenic metadata
- **WHEN** `SITE_CONFIG` is imported from `src/site/data.mjs`
- **THEN** `SITE_CONFIG.brandName === "Platenic"`, `SITE_CONFIG.defaultOrigin === "https://platenic.github.io"`, `SITE_CONFIG.plannedCustomDomain === "platenic.com"`, `SITE_CONFIG.supportEmail === "support@platenic.com"`, `SITE_CONFIG.privacyEmail === "privacy@platenic.com"`, and `SITE_CONFIG.githubUrl === "https://github.com/Platenic"`
- **AND** `SITE_CONFIG.tagline` and `SITE_CONFIG.description` are non-empty strings
- **AND** `Object.isFrozen(SITE_CONFIG)` is `true` and `Object.isFrozen(SITE_CONFIG.navLinks)` is `true`
- **AND** `SITE_CONFIG.navLinks` contains exactly 3 entries labeled `"Apps"`, `"Privacy"`, and `"Support"` pointing to `"/"`, `"/privacy/"`, and `"/support/"`

### Requirement: [CAT-002] Apple Application Portfolio Registry
`src/site/data.mjs` SHALL export a deeply frozen `APPS` array (`ruler` and `gauge`), `getAppBySlug(slug)` (case-insensitive, trimmed, returning `null` if missing/non-string), and `filterAppsByPlatform(platform)` (`"all"`, `"ios"`, `"macos"`, returning `[]` otherwise). Each app MUST include required metadata, routes, features, privacy highlights, and FAQs, with zero internal jargon in Ruler copy.

#### Scenario: Ruler and Gauge entries match App Store compliance disclosures
- **WHEN** `APPS`, `getAppBySlug`, and `filterAppsByPlatform` are evaluated
- **THEN** `APPS.map((a) => a.slug)` equals `["ruler", "gauge"]` and `Object.isFrozen(APPS)` is `true`
- **AND** each app entry is frozen and includes `slug`, `name`, `tagline`, `summary`, `platform`, `platformLabel`, `category`, `deviceRequirement`, `privacySummary`, `status`, `routes` (`detail`, `privacy`, `support`), `features` (`{ title, description }[]`), `privacyHighlights`, and `faqs` (`{ question, answer }[]`)
- **AND** `getAppBySlug("RULER")` returns the Ruler entry with `platform === "ios"`, `platformLabel === "iOS 26+"`, `deviceRequirement === "Requires an iPhone Pro or iPad Pro equipped with a LiDAR Scanner running iOS 26 or later."`, `privacySummary === "All camera frames, depth maps, and measurements are processed entirely on-device. Ruler does not track you or collect personal data."`, and routes `{ detail: "/ruler/", privacy: "/ruler/privacy/", support: "/ruler/support/" }`
- **AND** `getAppBySlug("gauge")` returns the Gauge entry with `platform === "macos"`, `platformLabel === "macOS 26+"`, `deviceRequirement === "Gauge requires a Mac with Apple silicon running macOS 26 or later."`, `privacySummary === "All data is processed on-device. Gauge does not track you or collect personal data."`, and routes `{ detail: "/gauge/", privacy: "/gauge/privacy/", support: "/gauge/support/" }`
- **AND** `getAppBySlug("unknown")` and `getAppBySlug(null)` return `null`
- **AND** `filterAppsByPlatform("all")` returns 2 apps, `filterAppsByPlatform("iOS")` returns `[ruler]`, `filterAppsByPlatform("MACOS")` returns `[gauge]`, and `filterAppsByPlatform("linux")` returns `[]`

#### Scenario: Ruler user-facing copy contains zero internal jargon
- **WHEN** all string fields in `getAppBySlug("ruler")` are serialized to text
- **THEN** the copy covers 3D cuboid measurement, two-sided draggable rulers with standoff handles, metric and imperial units with uncertainty readouts, axis focus, and tap-to-copy summary
- **AND** it contains none of `"SAM 2.1"`, `"Core ML"`, `"bundle-coreml-model"`, or `"Raycast"`

#### Scenario: Gauge user-facing copy covers core menu bar diagnostics
- **WHEN** all string fields in `getAppBySlug("gauge")` are serialized to text
- **THEN** the copy covers the menu bar speedometer dial across all 5 tiers (`Offline`, `Poor`, `Fair`, `Good`, `Excellent`), weighted `0–100` DNS (UDP 53) and HTTPS `HEAD` quality scoring, per-endpoint latency popover, and `Pause`/`Resume` and `Refresh` controls

### Requirement: [CAT-003] Bespoke Brand and Application SVG Graphics
`src/site/icons.mjs` SHALL export `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg(slug)`, and `renderAppPreviewSvg(slug)`. Returned strings MUST be self-contained inline `<svg>` elements with `viewBox` and no external URLs. App icon and preview functions MUST return distinct SVGs for `"ruler"` and `"gauge"` and throw `RangeError` for unknown or invalid slugs.

#### Scenario: Brand, favicon, app icons, and product previews render distinct valid SVGs
- **WHEN** `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg("ruler")`, `renderAppIconSvg("gauge")`, `renderAppPreviewSvg("ruler")`, and `renderAppPreviewSvg("gauge")` are called
- **THEN** each returns a trimmed string starting with `<svg` and ending with `</svg>` containing a `viewBox` attribute and `xmlns="http://www.w3.org/2000/svg"`, with no external `http://` or `https://` URLs outside the SVG XML namespace
- **AND** `renderAppIconSvg("ruler") !== renderAppIconSvg("gauge")` and `renderAppPreviewSvg("ruler") !== renderAppPreviewSvg("gauge")`
- **AND** `renderAppIconSvg("gauge")` includes a speedometer dial visual motif (240° 4-segment dial) and `renderAppPreviewSvg("gauge")` depicts DNS and HTTP scores with tier readouts
- **AND** `renderAppPreviewSvg("ruler")` depicts a 3D cuboid with dimension readouts
- **AND** calling `renderAppIconSvg("missing")`, `renderAppPreviewSvg("missing")`, `renderAppIconSvg(null)`, or `renderAppPreviewSvg(undefined)` throws a `RangeError`
