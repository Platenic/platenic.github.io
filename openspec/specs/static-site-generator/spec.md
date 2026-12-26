# Capability: static-site-generator

## Purpose
Renders all HTML pages (portfolio home, Ruler, Gauge, Stage, and Sentry detail pages, App Store compliance privacy and support pages, company privacy/support pages, and 404 page) with strict HTML escaping, semantic accessibility, root-relative internal routing, and builds a deterministic static site artifact verified for link integrity.

### Targets
- `@generate` `src/site/render.mjs`
- `@generate` `src/site/build.mjs`
- `@test` `tests/static-site-generator.test.mjs`

## Requirements

### Requirement: [SITE-001] HTML Escaping and Accessible Document Shell
`src/site/render.mjs` SHALL export `escapeHtml(value)` (escaping `&`, `<`, `>`, `"`, `'`) and `renderLayout({ title, description, canonicalPath, origin, bodyHtml, currentNav })` emitting a valid HTML5 document with viewport, canonical, Open Graph, favicon, stylesheet, deferred script, pre-paint theme script, skip link, header nav, `<main id="main-content">`, and footer using root-relative internal paths.

#### Scenario: HTML escaping prevents attribute and element injection
- **WHEN** `escapeHtml('<script>"a" & \'b\'</script>')` is called
- **THEN** it returns `'&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;'`

#### Scenario: Document shell contains required metadata, theme boot script, and landmark structure
- **WHEN** `renderLayout({ title: "Platenic", description: "Apple apps", canonicalPath: "/", origin: "https://platenic.github.io", bodyHtml: "<p>Hello</p>", currentNav: "apps" })` is called
- **THEN** the output starts with `<!DOCTYPE html>` and includes `<meta name="viewport"`, `<link rel="canonical" href="https://platenic.github.io/">`, `property="og:title"`, `property="og:description"`, `property="og:type"`, `property="og:url"`, `href="/assets/favicon.svg"`, `href="/assets/styles.css"`, `src="/assets/site.js" defer`, `localStorage.getItem("platenic.theme")`, `href="#main-content"`, `<main id="main-content">`, `support@platenic.com`, `privacy@platenic.com`, and `https://github.com/Platenic`

### Requirement: [SITE-002] Portfolio Home Page
`src/site/render.mjs` SHALL export `renderHomePage({ origin })` rendering the hero, platform filter controls (`All`, `iOS`, `macOS`), one `data-app-card` per app in `APPS` with icon, badge, summary, features, and detail/manual/privacy/support links, plus the three Platenic principles.

#### Scenario: Home page displays filterable Ruler, Gauge, Stage, and Sentry cards and company principles
- **WHEN** `renderHomePage({ origin: "https://platenic.github.io" })` is called
- **THEN** the HTML contains `data-filter-platform="all"`, `data-filter-platform="ios"`, `data-filter-platform="macos"`, `data-filter-status`, four `data-app-card` elements (`data-platform="ios"` and `data-platform="macos"`), links to `/ruler/`, `/ruler/manual/`, `/ruler/privacy/`, `/ruler/support/`, `/gauge/`, `/gauge/manual/`, `/gauge/privacy/`, `/gauge/support/`, `/stage/`, `/stage/manual/`, `/stage/privacy/`, `/stage/support/`, `/sentry/`, `/sentry/manual/`, `/sentry/privacy/`, and `/sentry/support/`, and headings for `"On-Device Privacy"`, `"Native Apple Platforms"`, and `"Unified Craft"`

### Requirement: [SITE-003] Dedicated Application Detail Pages
`src/site/render.mjs` SHALL export `renderAppPage(slug, { origin })` (throwing `RangeError` for unknown slug) rendering the app's icon, platform badge, tagline, summary, preview SVG (`renderAppPreviewSvg`), features, `deviceRequirement`, `privacySummary`, and links to its manual, privacy, and support pages.

#### Scenario: Detail pages render complete Ruler, Gauge, Stage, and Sentry showcases and reject unknown slugs
- **WHEN** `renderAppPage` is called for `"ruler"`, `"gauge"`, `"stage"`, and `"sentry"` with `{ origin: "https://platenic.github.io" }`
- **THEN** each contains the app's icon SVG, preview SVG, exact `deviceRequirement`, exact `privacySummary`, every feature title, and links to its manual, privacy, and support routes
- **AND** calling `renderAppPage("nonexistent")` throws a `RangeError`

### Requirement: [SITE-004] App Store Compliance Privacy and Support Pages
`src/site/render.mjs` SHALL export `renderAppPrivacyPage(slug, { origin })`, `renderAppSupportPage(slug, { origin })`, `renderCompanyPrivacyPage({ origin })`, `renderCompanySupportPage({ origin })`, and `renderNotFoundPage({ origin })`. App-specific functions MUST throw `RangeError` for unknown slugs and render required App Store disclosures, FAQs, manual links, and contact controls.

#### Scenario: App privacy and support pages meet App Store URL requirements
- **WHEN** `renderAppPrivacyPage` and `renderAppSupportPage` are called for `"ruler"`, `"gauge"`, `"stage"`, and `"sentry"`
- **THEN** each privacy page contains the exact `privacySummary`, `"zero personal data"` or `"does not collect"`, `app.platformLabel`, and `privacy@platenic.com`
- **AND** each support page contains `app.deviceRequirement`, every FAQ question, a link to `app.routes.manual`, `mailto:support@platenic.com?subject=` containing the URL-encoded app name, and `data-copy-email="support@platenic.com"`
- **AND** calling `renderAppPrivacyPage("missing")` or `renderAppSupportPage("missing")` throws a `RangeError`

#### Scenario: Company compliance and 404 pages cross-link all routes
- **WHEN** `renderCompanyPrivacyPage()`, `renderCompanySupportPage()`, and `renderNotFoundPage()` are called
- **THEN** company privacy links to `/ruler/privacy/`, `/gauge/privacy/`, `/stage/privacy/`, and `/sentry/privacy/`
- **AND** company support links to `/ruler/support/`, `/gauge/support/`, `/stage/support/`, and `/sentry/support/` and includes `data-copy-email="support@platenic.com"`
- **AND** the 404 page includes links to `/` and `/support/`

### Requirement: [SITE-005] Deterministic Static Site Build and Link Integrity
`src/site/build.mjs` SHALL export `buildSite({ outDir, origin })` (defaulting to `"dist"` and `SITE_CONFIG.defaultOrigin`) and support CLI flags `--out` and `--origin`. It MUST deterministically write all HTML, assets, copied `assets/manual/` media, `robots.txt`, `sitemap.xml`, and `.nojekyll`, return `{ outDir, files }` sorted, strip trailing slashes from `origin`, and keep every root-relative link valid.

#### Scenario: buildSite writes complete artifact tree with zero broken internal links
- **WHEN** `buildSite({ outDir: tmpDir, origin: "https://platenic.github.io/" })` runs twice into fresh temporary directories
- **THEN** both builds produce identical sorted `files` lists containing all 26 core files (`index.html`, `404.html`, `privacy/index.html`, `support/index.html`, `<slug>/{index,manual/index,privacy/index,support/index}.html` for all 4 apps, `assets/styles.css`, `assets/site.js`, `assets/favicon.svg`, `robots.txt`, `sitemap.xml`, `.nojekyll`) plus all copied `assets/manual/` files with byte-identical contents
- **AND** `robots.txt` contains `Sitemap: https://platenic.github.io/sitemap.xml` (no double slash)
- **AND** `sitemap.xml` lists all 19 canonical pages (`/` plus `/privacy/`, `/support/`, and the 16 app pages) and excludes `/404.html`
- **AND** every root-relative `href="/..."`, `src="/..."`, and `poster="/..."` across all generated `.html` files resolves to a file in `tmpDir`

#### Scenario: CLI execution builds into custom --out and --origin
- **WHEN** `node src/site/build.mjs --out <tmpDir> --origin https://platenic.com` is executed
- **THEN** the command exits `0`, writes the complete site into `<tmpDir>`, and `robots.txt` references `https://platenic.com/sitemap.xml`

### Requirement: [SITE-006] Dedicated Application User Manual Pages
`src/site/render.mjs` SHALL export `renderAppManualPage(slug, { origin })` (throwing `RangeError` for unknown slug) rendering `/<slug>/manual/index.html` with breadcrumbs, TOC navigation, walkthrough sections with dark-mode WebP screenshots and MP4/WebM animations, a responsive Settings & Controls table, tips, and cross-links.

#### Scenario: Manual pages render TOC, dark-mode media, settings table, and reject unknown slugs
- **WHEN** `renderAppManualPage` is called for `"ruler"`, `"gauge"`, `"stage"`, and `"sentry"` with `{ origin: "https://platenic.github.io" }`
- **THEN** each contains `aria-label="Manual sections"`, every section `id` and `title`, every setting `name` and `defaultValue` in `<table class="settings-table">`, `<figure class="manual-figure">` screenshots, `<video data-manual-video` with `autoplay`, `loop`, `muted`, `playsinline`, `controls`, `poster=`, `video/webm`, and `video/mp4` sources, and links to the app's detail, privacy, and support pages
- **AND** calling `renderAppManualPage("nonexistent")` throws a `RangeError`
