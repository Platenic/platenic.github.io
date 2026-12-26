# Capability: portfolio-catalog

## Purpose
Provides the App Store portfolio catalog for Platenic's Apple applications (**Platenic Ruler**, **Platenic Gauge**, **Platenic Stage**, and **Platenic Guard**), lookup/filter helpers, and bespoke inline SVG brand marks, app icons, and product preview illustrations.

### Targets
- `@generate` `src/site/data.mjs`
- `@generate` `src/site/icons.mjs`
- `@test` `tests/portfolio-catalog.test.mjs`

## Requirements

### Requirement: [CAT-001] Site Configuration and Contact Metadata
`src/site/data.mjs` SHALL export a deeply frozen `SITE_CONFIG` object containing Platenic's `brandName`, `tagline`, `description`, `defaultOrigin`, `plannedCustomDomain`, `effectiveDate`, `legalEntity`, `supportEmail`, `privacyEmail`, `githubUrl`, `appleEulaUrl`, `appleRefundUrl`, and `navLinks` (`Apps`, `Privacy`, `Support`).

#### Scenario: Site configuration exposes canonical Platenic metadata
- **WHEN** `SITE_CONFIG` is imported from `src/site/data.mjs`
- **THEN** `SITE_CONFIG.brandName === "Platenic"`, `SITE_CONFIG.defaultOrigin === "https://platenic.com"`, `SITE_CONFIG.plannedCustomDomain === "platenic.com"`, `SITE_CONFIG.effectiveDate === "2026-12-26"`, `SITE_CONFIG.supportEmail === "support@platenic.com"`, `SITE_CONFIG.privacyEmail === "privacy@platenic.com"`, `SITE_CONFIG.githubUrl === "https://github.com/Platenic"`, `SITE_CONFIG.appleEulaUrl === "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"`, and `SITE_CONFIG.appleRefundUrl === "https://reportaproblem.apple.com"`
- **AND** `SITE_CONFIG.tagline`, `SITE_CONFIG.description`, and `SITE_CONFIG.legalEntity` are non-empty strings
- **AND** `Object.isFrozen(SITE_CONFIG)` is `true` and `Object.isFrozen(SITE_CONFIG.navLinks)` is `true`
- **AND** `SITE_CONFIG.navLinks` contains exactly 3 entries labeled `"Apps"`, `"Privacy"`, and `"Support"` pointing to `"/"`, `"/privacy/"`, and `"/support/"`

### Requirement: [CAT-002] Apple Application Portfolio Registry
`src/site/data.mjs` SHALL export a deeply frozen `APPS` array (`ruler`, `gauge`, `stage`, and `guard`), `getAppBySlug(slug)` (case-insensitive, trimmed), and `filterAppsByPlatform(platform)` (`"all"`, `"ios"`, `"macos"`). Each app MUST use the `Platenic <Noun>` display name, include routes, features, privacy highlights, FAQs, and manual metadata, and avoid internal jargon in Ruler copy.

#### Scenario: Ruler, Gauge, Stage, and Guard entries match App Store compliance disclosures
- **WHEN** `APPS`, `getAppBySlug`, and `filterAppsByPlatform` are evaluated
- **THEN** `APPS.map((a) => a.slug)` equals `["ruler", "gauge", "stage", "guard"]` and `Object.isFrozen(APPS)` is `true`
- **AND** each app entry is frozen and includes `slug`, `name`, `tagline`, `summary`, `platform`, `platformLabel`, `category`, `deviceRequirement`, `privacySummary`, `status`, `routes`, `features`, `privacyHighlights`, `faqs`, and `manual`
- **AND** `getAppBySlug("RULER")` returns `name === "Platenic Ruler"`, `platform === "ios"`, `platformLabel === "iOS 26+"`, and routes `{ detail: "/ruler/", manual: "/ruler/manual/", privacy: "/ruler/privacy/", support: "/ruler/support/" }`
- **AND** `getAppBySlug("gauge")` returns `name === "Platenic Gauge"`, `platform === "macos"`, `platformLabel === "macOS 26+"`, and `privacySummary` mentioning Cloudflare, Google, Quad9, Cisco OpenDNS, Apple, and AWS diagnostic probes with cookies disabled
- **AND** `getAppBySlug("stage")` returns `name === "Platenic Stage"`, `platform === "macos"`, `platformLabel === "macOS 26+"`, `category === "Video"`, and does NOT instruct users to click `"Enable Virtual Camera"`
- **AND** `getAppBySlug("guard")` returns `name === "Platenic Guard"`, `platform === "ios"`, `platformLabel === "iOS 26+"`, `category === "Utilities"`, `routes` under `/guard/`, `privacySummary` confirming iCloud Backup exclusion and no Apple Photos access, audio default `"Off"`, and `"Low-Power Dim"` copy (no `"Stealth Dim"` or `"inconspicuous"`)
- **AND** `getAppBySlug("unknown")` and `getAppBySlug(null)` return `null`
- **AND** `filterAppsByPlatform("all")` returns 4 apps, `filterAppsByPlatform("iOS")` returns `[ruler, guard]`, `filterAppsByPlatform("MACOS")` returns `[gauge, stage]`, and `filterAppsByPlatform("linux")` returns `[]`

#### Scenario: Ruler user-facing copy contains zero internal jargon
- **WHEN** all string fields in `getAppBySlug("ruler")` are serialized to text
- **THEN** the copy covers 3D cuboid measurement, Standard AR Mode with LiDAR recommendation, two-sided draggable rulers with standoff handles, metric and imperial units with uncertainty readouts, axis focus, and tap-to-copy summary
- **AND** it contains none of `"SAM 2.1"`, `"Core ML"`, `"bundle-coreml-model"`, `"Raycast"`, `"2D only"`, or `"Box Detection"`

#### Scenario: Gauge user-facing copy covers core menu bar diagnostics
- **WHEN** all string fields in `getAppBySlug("gauge")` are serialized to text
- **THEN** the copy covers the menu bar speedometer dial across all 5 tiers (`Offline`, `Poor`, `Fair`, `Good`, `Excellent`), weighted `0–100` DNS (UDP 53) and HTTPS `HEAD` quality scoring with `UDP/53 blocked` handling, sparkline, `Poll Interval` (`10s`/`30s`/`60s`), `Launch at Login`, per-endpoint latency popover, and `Pause`/`Resume` and `Refresh` controls

#### Scenario: Stage user-facing copy covers virtual camera and per-part overlays
- **WHEN** all string fields in `getAppBySlug("stage")` are serialized to text
- **THEN** the copy covers `Platenic Stage Camera`, independent `Eyes`, `Hair`, `Ears`, and `Body` overlays, `Freeze Frame`, `Privacy Cover` (stopping the hardware camera indicator LED), automatic extension status with `"Open Extension Settings"`, and notes virtual audio is not included in v1

#### Scenario: Guard user-facing copy covers motion detection, BLE triggers, and local Event Library
- **WHEN** all string fields in `getAppBySlug("guard")` are serialized to text
- **THEN** the copy covers on-device motion detection, Bluetooth Low Energy (`BLE`) triggers (custom BLE button or second iPhone/iPad in `Remote Mode`), fixed and motion-extended video clips, `"Low-Power Dim"`, encrypted BLE pairing, configurable storage budget (`2 GB` default) with `250 MB` low-space guard, and the local in-app `Event Library` excluded from iCloud Backup that never accesses Apple Photos

#### Scenario: Each application defines a complete frozen user manual catalog
- **WHEN** `app.manual` is inspected for `ruler`, `gauge`, `stage`, and `guard`
- **THEN** `Object.isFrozen(app.manual)` is `true` with non-empty `intro`, at least 3 frozen `sections` (`id`, `title`, `summary`, `steps`, `media`), at least 3 frozen `settings` (`name`, `options`, `defaultValue`, `description`), and non-empty frozen `tips`
- **AND** every manual `media` entry references `/assets/manual/<slug>/` files matching its `kind` (`screenshot` uses `files.webp`; `animation` uses `files.mp4`, `files.webm`, `files.poster`)

### Requirement: [CAT-003] Bespoke Brand and Application SVG Graphics
`src/site/icons.mjs` SHALL export `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg(slug)`, and `renderAppPreviewSvg(slug)` returning self-contained inline `<svg>` elements with `viewBox` and no external URLs, distinct for `"ruler"`, `"gauge"`, `"stage"`, and `"guard"`, throwing `RangeError` for unknown slugs.

#### Scenario: Brand, favicon, app icons, and product previews render distinct valid SVGs
- **WHEN** `renderBrandMarkSvg()`, `renderFaviconSvg()`, `renderAppIconSvg`, and `renderAppPreviewSvg` are called for `"ruler"`, `"gauge"`, `"stage"`, and `"guard"`
- **THEN** each returns a trimmed string starting with `<svg` and ending with `</svg>` containing a `viewBox` attribute and `xmlns="http://www.w3.org/2000/svg"`, with no external `http://` or `https://` URLs outside the SVG XML namespace
- **AND** all four app icon SVGs are pairwise distinct and all four app preview SVGs are pairwise distinct
- **AND** `renderAppIconSvg("gauge")` includes a speedometer dial visual motif (240° 4-segment dial) and `renderAppPreviewSvg("gauge")` depicts DNS and HTTP scores with tier readouts
- **AND** `renderAppPreviewSvg("ruler")` depicts a 3D cuboid with dimension readouts
- **AND** `renderAppIconSvg("stage")` depicts a viewfinder lens motif and `renderAppPreviewSvg("stage")` depicts `Eyes`, `Hair`, `Ears`, and `Body` controls plus `Freeze Frame` and `Privacy Cover`
- **AND** `renderAppIconSvg("guard")` depicts a camera aperture shield motif and `renderAppPreviewSvg("guard")` depicts `Armed`, `Motion`, `Bluetooth`, and `Event Library` controls
- **AND** calling `renderAppIconSvg("missing")`, `renderAppPreviewSvg("missing")`, `renderAppIconSvg(null)`, or `renderAppPreviewSvg(undefined)` throws a `RangeError`
