# Capability: portfolio-catalog

## Purpose
Defines the single source of truth for Platenic company metadata, contact addresses, Apple application portfolio entries (**Ruler**, **Gauge**, **Stage**, and **Sentry**), lookup/filter helpers, and bespoke inline SVG brand marks, app icons, and product preview illustrations.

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
`src/site/data.mjs` SHALL export a deeply frozen `APPS` array (`ruler`, `gauge`, `stage`, and `sentry`), `getAppBySlug(slug)` (case-insensitive, trimmed, returning `null` if missing/non-string), and `filterAppsByPlatform(platform)` (`"all"`, `"ios"`, `"macos"`, returning `[]` otherwise). Each app MUST include required metadata, routes, features, privacy highlights, and FAQs, with zero internal jargon in Ruler copy.

#### Scenario: Ruler, Gauge, Stage, and Sentry entries match App Store compliance disclosures
- **WHEN** `APPS`, `getAppBySlug`, and `filterAppsByPlatform` are evaluated
- **THEN** `APPS.map((a) => a.slug)` equals `["ruler", "gauge", "stage", "sentry"]` and `Object.isFrozen(APPS)` is `true`
- **AND** each app entry is frozen and includes `slug`, `name`, `tagline`, `summary`, `platform`, `platformLabel`, `category`, `deviceRequirement`, `privacySummary`, `status`, `routes` (`detail`, `manual`, `privacy`, `support`), `features` (`{ title, description }[]`), `privacyHighlights`, `faqs` (`{ question, answer }[]`), and `manual` (`intro`, `sections`, `settings`, `tips`)
- **AND** `getAppBySlug("RULER")` returns the Ruler entry with `platform === "ios"`, `platformLabel === "iOS 26+"`, `deviceRequirement === "Requires an iPhone Pro or iPad Pro equipped with a LiDAR Scanner running iOS 26 or later."`, `privacySummary === "All camera frames, depth maps, and measurements are processed entirely on-device. Ruler does not track you or collect personal data."`, and routes `{ detail: "/ruler/", manual: "/ruler/manual/", privacy: "/ruler/privacy/", support: "/ruler/support/" }`
- **AND** `getAppBySlug("gauge")` returns the Gauge entry with `platform === "macos"`, `platformLabel === "macOS 26+"`, `deviceRequirement === "Gauge requires a Mac with Apple silicon running macOS 26 or later."`, `privacySummary === "All data is processed on-device. Gauge does not track you or collect personal data."`, and routes `{ detail: "/gauge/", manual: "/gauge/manual/", privacy: "/gauge/privacy/", support: "/gauge/support/" }`
- **AND** `getAppBySlug("stage")` returns the Stage entry with `platform === "macos"`, `platformLabel === "macOS 26+"`, `category === "Video"`, `deviceRequirement === "Stage requires a Mac with Apple silicon running macOS 26 or later."`, `privacySummary === "All camera frames, face tracking, and virtual overlays are processed strictly on-device. Stage does not track you or collect personal data."`, and routes `{ detail: "/stage/", manual: "/stage/manual/", privacy: "/stage/privacy/", support: "/stage/support/" }`
- **AND** `getAppBySlug("sentry")` returns the Sentry entry with `platform === "ios"`, `platformLabel === "iOS 26+"`, `category === "Utilities"`, `deviceRequirement === "Sentry requires an iPhone or iPad with a built-in video camera running iOS 26 or later."`, `privacySummary === "All camera frames, motion detection, and Bluetooth triggers run strictly on-device with zero cloud uploads or tracking. Recorded clips stay inside your local in-app Event Library and Sentry never accesses Apple Photos."`, and routes `{ detail: "/sentry/", manual: "/sentry/manual/", privacy: "/sentry/privacy/", support: "/sentry/support/" }`
- **AND** `getAppBySlug("unknown")` and `getAppBySlug(null)` return `null`
- **AND** `filterAppsByPlatform("all")` returns 4 apps, `filterAppsByPlatform("iOS")` returns `[ruler, sentry]`, `filterAppsByPlatform("MACOS")` returns `[gauge, stage]`, and `filterAppsByPlatform("linux")` returns `[]`

#### Scenario: Ruler user-facing copy contains zero internal jargon
- **WHEN** all string fields in `getAppBySlug("ruler")` are serialized to text
- **THEN** the copy covers 3D cuboid measurement, two-sided draggable rulers with standoff handles, metric and imperial units with uncertainty readouts, axis focus, and tap-to-copy summary
- **AND** it contains none of `"SAM 2.1"`, `"Core ML"`, `"bundle-coreml-model"`, `"Raycast"`, `"2D only"`, or `"Box Detection"`

#### Scenario: Gauge user-facing copy covers core menu bar diagnostics
- **WHEN** all string fields in `getAppBySlug("gauge")` are serialized to text
- **THEN** the copy covers the menu bar speedometer dial across all 5 tiers (`Offline`, `Poor`, `Fair`, `Good`, `Excellent`), weighted `0–100` DNS (UDP 53) and HTTPS `HEAD` quality scoring, per-endpoint latency popover, and `Pause`/`Resume` and `Refresh` controls

#### Scenario: Stage user-facing copy covers virtual camera and per-part overlays
- **WHEN** all string fields in `getAppBySlug("stage")` are serialized to text
- **THEN** the copy covers `Platenic Stage Camera`, independent `Eyes`, `Hair`, `Ears`, and `Body` overlays, `Freeze Frame`, `Privacy Cover`, and notes virtual audio is not included in v1

#### Scenario: Sentry user-facing copy covers motion detection, BLE triggers, and local Event Library
- **WHEN** all string fields in `getAppBySlug("sentry")` are serialized to text
- **THEN** the copy covers on-device motion detection, Bluetooth Low Energy (`BLE`) triggers (custom BLE button or second iPhone/iPad in `Remote Mode`), fixed and motion-extended video clips, and the local in-app `Event Library` that never accesses Apple Photos

#### Scenario: Each application defines a complete frozen user manual catalog
- **WHEN** `app.manual` is inspected for `ruler`, `gauge`, `stage`, and `sentry`
- **THEN** `Object.isFrozen(app.manual)` is `true` with non-empty `intro`, at least 3 frozen `sections` (`id`, `title`, `summary`, `steps`, `media`), at least 3 frozen `settings` (`name`, `options`, `defaultValue`, `description`), and non-empty frozen `tips`
- **AND** every manual `media` entry references `/assets/manual/<slug>/` files matching its `kind` (`screenshot` uses `files.webp`; `animation` uses `files.mp4`, `files.webm`, `files.poster`)

### Requirement: [CAT-003] Bespoke Brand and Application SVG Graphics
`src/site/icons.mjs` SHALL export `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg(slug)`, and `renderAppPreviewSvg(slug)`. Returned strings MUST be self-contained inline `<svg>` elements with `viewBox` and no external URLs. App icon and preview functions MUST return distinct SVGs for `"ruler"`, `"gauge"`, `"stage"`, and `"sentry"` and throw `RangeError` for unknown or invalid slugs.

#### Scenario: Brand, favicon, app icons, and product previews render distinct valid SVGs
- **WHEN** `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg`, and `renderAppPreviewSvg` are called for `"ruler"`, `"gauge"`, `"stage"`, and `"sentry"`
- **THEN** each returns a trimmed string starting with `<svg` and ending with `</svg>` containing a `viewBox` attribute and `xmlns="http://www.w3.org/2000/svg"`, with no external `http://` or `https://` URLs outside the SVG XML namespace
- **AND** all four app icon SVGs are pairwise distinct and all four app preview SVGs are pairwise distinct
- **AND** `renderAppIconSvg("gauge")` includes a speedometer dial visual motif (240° 4-segment dial) and `renderAppPreviewSvg("gauge")` depicts DNS and HTTP scores with tier readouts
- **AND** `renderAppPreviewSvg("ruler")` depicts a 3D cuboid with dimension readouts
- **AND** `renderAppIconSvg("stage")` depicts a viewfinder lens motif and `renderAppPreviewSvg("stage")` depicts `Eyes`, `Hair`, `Ears`, and `Body` controls plus `Freeze Frame` and `Privacy Cover`
- **AND** `renderAppIconSvg("sentry")` depicts a camera aperture shield motif and `renderAppPreviewSvg("sentry")` depicts `Armed`, `Motion`, `Bluetooth`, and `Event Library` controls
- **AND** calling `renderAppIconSvg("missing")`, `renderAppPreviewSvg("missing")`, `renderAppIconSvg(null)`, or `renderAppPreviewSvg(undefined)` throws a `RangeError`
