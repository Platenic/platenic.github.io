// GENERATED FROM SPEC: openspec/specs/design-and-interactivity/spec.md — DO NOT EDIT MANUALLY

function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) {
      deepFreeze(value[key]);
    }
  }
  return value;
}

export const DESIGN_TOKENS = deepFreeze({
  colors: {
    accent: "#00ccf0",
    success: "#30d158",
    warning: "#ff9f0a",
    destructive: "#ff453a",
  },
  spacing: {
    xxs: 4,
    xs: 6,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  radii: {
    chip: 10,
    banner: 12,
    card: 16,
    modal: 22,
  },
  metrics: {
    minimumTouchTarget: 44,
    hairlineBorderWidth: 1,
  },
});

export function renderStylesheet() {
  const { colors, spacing, radii, metrics } = DESIGN_TOKENS;
  return `/* GENERATED FROM SPEC: openspec/specs/design-and-interactivity/spec.md — DO NOT EDIT MANUALLY */

:root,
[data-theme="dark"] {
  --color-accent: ${colors.accent};
  --color-accent-text: #4de2fb;
  --color-accent-soft: rgba(0, 204, 240, 0.14);
  --color-accent-border: rgba(0, 204, 240, 0.38);
  --color-success: ${colors.success};
  --color-warning: ${colors.warning};
  --color-destructive: ${colors.destructive};

  --bg-canvas: #060b14;
  --bg-elevated: #0b1424;
  --bg-header: rgba(6, 11, 20, 0.80);
  --bg-glass: rgba(255, 255, 255, 0.045);
  --bg-glass-hover: rgba(255, 255, 255, 0.075);
  --bg-pill: rgba(255, 255, 255, 0.07);
  --border-hairline: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.22);

  --text-primary: #f2f7fd;
  --text-secondary: #a8b9cf;
  --text-muted: #7f94ae;
  --text-on-accent: #03121a;

  --glow-top: rgba(0, 204, 240, 0.15);
  --glow-secondary: rgba(48, 209, 88, 0.08);
  --shadow-card: 0 20px 48px rgba(0, 0, 0, 0.42);
  --shadow-soft: 0 8px 24px rgba(0, 0, 0, 0.28);

  --space-xxs: ${spacing.xxs}px;
  --space-xs: ${spacing.xs}px;
  --space-sm: ${spacing.sm}px;
  --space-md: ${spacing.md}px;
  --space-lg: ${spacing.lg}px;
  --space-xl: ${spacing.xl}px;

  --radius-chip: ${radii.chip}px;
  --radius-banner: ${radii.banner}px;
  --radius-card: ${radii.card}px;
  --radius-modal: ${radii.modal}px;

  --min-touch: ${metrics.minimumTouchTarget}px;
  --hairline: ${metrics.hairlineBorderWidth}px;

  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color-scheme: dark;
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    --color-accent-text: #006f87;
    --color-accent-soft: rgba(0, 146, 178, 0.11);
    --color-accent-border: rgba(0, 146, 178, 0.34);

    --bg-canvas: #f4f7fb;
    --bg-elevated: #ffffff;
    --bg-header: rgba(244, 247, 251, 0.84);
    --bg-glass: rgba(255, 255, 255, 0.82);
    --bg-glass-hover: rgba(255, 255, 255, 0.96);
    --bg-pill: rgba(12, 26, 48, 0.06);
    --border-hairline: rgba(12, 26, 48, 0.11);
    --border-strong: rgba(12, 26, 48, 0.22);

    --text-primary: #0b1628;
    --text-secondary: #3f526a;
    --text-muted: #5a6d85;
    --text-on-accent: #03151d;

    --glow-top: rgba(0, 184, 219, 0.12);
    --glow-secondary: rgba(48, 209, 88, 0.08);
    --shadow-card: 0 18px 40px rgba(14, 30, 56, 0.09);
    --shadow-soft: 0 6px 18px rgba(14, 30, 56, 0.06);
    color-scheme: light;
  }
}

[data-theme="light"] {
  --color-accent-text: #006f87;
  --color-accent-soft: rgba(0, 146, 178, 0.11);
  --color-accent-border: rgba(0, 146, 178, 0.34);

  --bg-canvas: #f4f7fb;
  --bg-elevated: #ffffff;
  --bg-header: rgba(244, 247, 251, 0.84);
  --bg-glass: rgba(255, 255, 255, 0.82);
  --bg-glass-hover: rgba(255, 255, 255, 0.96);
  --bg-pill: rgba(12, 26, 48, 0.06);
  --border-hairline: rgba(12, 26, 48, 0.11);
  --border-strong: rgba(12, 26, 48, 0.22);

  --text-primary: #0b1628;
  --text-secondary: #3f526a;
  --text-muted: #5a6d85;
  --text-on-accent: #03151d;

  --glow-top: rgba(0, 184, 219, 0.12);
  --glow-secondary: rgba(48, 209, 88, 0.08);
  --shadow-card: 0 18px 40px rgba(14, 30, 56, 0.09);
  --shadow-soft: 0 6px 18px rgba(14, 30, 56, 0.06);
  color-scheme: light;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-family: var(--font-sans);
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-canvas);
  background-image:
    radial-gradient(ellipse 80% 42% at 50% -10%, var(--glow-top), transparent 72%),
    radial-gradient(ellipse 50% 35% at 88% 12%, var(--glow-secondary), transparent 70%);
  background-repeat: no-repeat;
  color: var(--text-primary);
  line-height: 1.6;
}

img,
svg {
  display: block;
  max-width: 100%;
}

a {
  color: var(--color-accent-text);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: var(--space-sm);
  z-index: 1000;
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-chip);
  background: var(--color-accent);
  color: var(--text-on-accent);
  font-weight: 700;
}

.skip-link:focus {
  left: var(--space-lg);
  text-decoration: none;
}

.container {
  width: 100%;
  max-width: 1120px;
  margin-inline: auto;
  padding-inline: var(--space-xl);
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg-header);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: var(--hairline) solid var(--border-hairline);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  min-height: 68px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: var(--min-touch);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
}

.brand-link:hover {
  text-decoration: none;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: var(--space-xxs);
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--min-touch);
  padding: 0 var(--space-md);
  border-radius: var(--radius-chip);
  color: var(--text-secondary);
  font-size: 0.94rem;
  font-weight: 600;
  transition: color 0.18s ease, background-color 0.18s ease;
}

.nav-link:hover,
.nav-link[aria-current="page"] {
  color: var(--text-primary);
  background: var(--bg-pill);
  text-decoration: none;
}

.nav-link[aria-current="page"] {
  color: var(--color-accent-text);
  background: var(--color-accent-soft);
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  min-width: var(--min-touch);
  min-height: var(--min-touch);
  padding: 0 var(--space-md);
  border: var(--hairline) solid var(--border-hairline);
  border-radius: var(--radius-chip);
  background: var(--bg-glass);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.icon-button:hover {
  background: var(--bg-glass-hover);
  border-color: var(--border-strong);
}

.nav-toggle {
  display: none;
}

/* Main layout */
main {
  flex: 1;
}

.hero {
  padding: 72px 0 48px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xs) var(--space-md);
  border-radius: 999px;
  border: var(--hairline) solid var(--color-accent-border);
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.hero h1 {
  margin: var(--space-lg) 0 var(--space-md);
  font-size: clamp(2.25rem, 5vw, 3.65rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
  max-width: 18ch;
}

.hero-lead {
  margin: 0;
  max-width: 60ch;
  color: var(--text-secondary);
  font-size: clamp(1.04rem, 1.8vw, 1.2rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  margin-top: var(--space-xl);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  min-height: var(--min-touch);
  padding: 0 20px;
  border-radius: var(--radius-banner);
  border: var(--hairline) solid transparent;
  font-family: inherit;
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.16s ease, background-color 0.18s ease, border-color 0.18s ease;
}

.btn:hover {
  text-decoration: none;
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--color-accent);
  color: var(--text-on-accent);
  box-shadow: 0 8px 24px rgba(0, 204, 240, 0.24);
}

.btn-primary:hover {
  background: #23d7f5;
}

.btn-secondary {
  background: var(--bg-glass);
  color: var(--text-primary);
  border-color: var(--border-hairline);
}

.btn-secondary:hover {
  background: var(--bg-glass-hover);
  border-color: var(--border-strong);
}

/* Sections */
.section {
  padding: 40px 0 64px;
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

.section-header h2 {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
  letter-spacing: -0.025em;
}

.section-subtitle {
  margin: var(--space-xxs) 0 0;
  color: var(--text-secondary);
}

/* Filter bar */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
}

.filter-group {
  display: inline-flex;
  padding: var(--space-xxs);
  gap: var(--space-xxs);
  border-radius: var(--radius-banner);
  border: var(--hairline) solid var(--border-hairline);
  background: var(--bg-glass);
}

.filter-btn {
  min-height: var(--min-touch);
  padding: 0 var(--space-lg);
  border: none;
  border-radius: var(--radius-chip);
  background: transparent;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.filter-btn:hover {
  color: var(--text-primary);
}

.filter-btn[aria-pressed="true"] {
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
  box-shadow: inset 0 0 0 var(--hairline) var(--color-accent-border);
}

.filter-status {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 600;
}

/* Glass cards & portfolio grid */
.glass-card {
  background: var(--bg-glass);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: var(--hairline) solid var(--border-hairline);
  border-radius: var(--radius-modal);
  box-shadow: var(--shadow-card);
}

.apps-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xl);
}

.app-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.app-card[hidden] {
  display: none;
}

.app-card:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  background: var(--bg-glass-hover);
}

.app-card-head {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.app-icon-frame {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.app-icon-frame svg {
  width: 100%;
  height: 100%;
}

.app-icon-lg {
  width: 96px;
  height: 96px;
  border-radius: var(--radius-modal);
}

.app-card-meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-xxs);
}

.app-card-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
}

.app-card h3 {
  margin: 0;
  font-size: 1.45rem;
  letter-spacing: -0.02em;
}

.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  align-items: center;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-chip);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  border: var(--hairline) solid var(--border-hairline);
  background: var(--bg-pill);
  color: var(--text-secondary);
}

.badge-accent {
  border-color: var(--color-accent-border);
  background: var(--color-accent-soft);
  color: var(--color-accent-text);
}

.badge-success {
  border-color: rgba(48, 209, 88, 0.35);
  background: rgba(48, 209, 88, 0.14);
  color: var(--color-success);
}

.app-tagline {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.app-summary {
  margin: 0 0 var(--space-lg);
  color: var(--text-secondary);
}

.feature-pills {
  list-style: none;
  margin: 0 0 var(--space-xl);
  padding: 0;
  display: grid;
  gap: var(--space-sm);
}

.feature-pills li {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  color: var(--text-primary);
  font-size: 0.92rem;
}

.feature-pills li::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  margin-top: 9px;
  flex-shrink: 0;
}

.app-card-footer {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding-top: var(--space-lg);
  border-top: var(--hairline) solid var(--border-hairline);
}

.inline-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.inline-links a {
  display: inline-flex;
  align-items: center;
  min-height: var(--min-touch);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.inline-links a:hover {
  color: var(--color-accent-text);
}

/* Principles grid */
.principles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-lg);
}

.principle-card {
  padding: var(--space-xl);
  border-radius: var(--radius-card);
}

.principle-card h3 {
  margin: 0 0 var(--space-sm);
  font-size: 1.1rem;
  letter-spacing: -0.015em;
}

.principle-card p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.95rem;
}

/* Detail pages */
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
  padding-top: 32px;
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 600;
}

.breadcrumb a {
  color: var(--text-secondary);
}

.detail-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  align-items: center;
  gap: 36px;
  padding: 28px 0 48px;
}

.detail-hero-head {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.detail-hero h1 {
  margin: 0 0 var(--space-xs);
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.preview-frame {
  border-radius: var(--radius-modal);
  overflow: hidden;
  border: var(--hairline) solid var(--border-hairline);
  box-shadow: var(--shadow-card);
  background: #060b14;
}

.preview-frame svg {
  width: 100%;
  height: auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-lg);
}

.feature-card {
  padding: var(--space-xl);
  border-radius: var(--radius-card);
}

.feature-card h3 {
  margin: 0 0 var(--space-sm);
  font-size: 1.05rem;
}

.feature-card p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.93rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-lg);
}

.callout-card {
  padding: 28px;
  border-radius: var(--radius-card);
}

.callout-card h2 {
  margin: 0 0 var(--space-sm);
  font-size: 1.2rem;
}

.callout-card p {
  margin: 0;
  color: var(--text-secondary);
}

/* Compliance & Prose pages */
.page-header {
  padding: 48px 0 28px;
  max-width: 72ch;
}

.page-header h1 {
  margin: var(--space-md) 0 var(--space-sm);
  font-size: clamp(1.9rem, 3.8vw, 2.75rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.prose-stack {
  display: grid;
  gap: var(--space-lg);
  max-width: 78ch;
}

.prose-card {
  padding: 28px;
  border-radius: var(--radius-card);
}

.prose-card h2 {
  margin: 0 0 var(--space-sm);
  font-size: 1.22rem;
}

.prose-card p {
  margin: 0 0 var(--space-md);
  color: var(--text-secondary);
}

.prose-card p:last-child {
  margin-bottom: 0;
}

.prose-list {
  margin: 0;
  padding-left: 1.25rem;
  color: var(--text-secondary);
  display: grid;
  gap: var(--space-sm);
}

.faq-list {
  display: grid;
  gap: var(--space-md);
}

.faq-item {
  padding: var(--space-lg) var(--space-xl);
  border-radius: var(--radius-card);
  border: var(--hairline) solid var(--border-hairline);
  background: var(--bg-glass);
}

.faq-item summary {
  cursor: pointer;
  min-height: var(--min-touch);
  display: flex;
  align-items: center;
  font-weight: 600;
  color: var(--text-primary);
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item p {
  margin: var(--space-sm) 0 0;
  color: var(--text-secondary);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.not-found-card {
  max-width: 560px;
  margin: 72px auto;
  padding: 40px 32px;
  text-align: center;
}

.not-found-code {
  margin: 0;
  font-size: 3.5rem;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
}

/* User Manual pages */
.manual-header {
  max-width: 78ch;
}

.manual-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: var(--space-xl);
  align-items: start;
  margin-top: var(--space-lg);
}

.manual-toc {
  position: sticky;
  top: 88px;
  padding: var(--space-lg);
  border-radius: var(--radius-card);
}

.manual-toc h2 {
  margin: 0 0 var(--space-sm);
  font-size: 0.92rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.manual-toc ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-xs);
}

.manual-toc a {
  display: flex;
  align-items: center;
  min-height: 36px;
  padding: var(--space-xxs) var(--space-sm);
  border-radius: var(--radius-chip);
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

.manual-toc a:hover {
  background: var(--bg-pill);
  color: var(--color-accent-text);
  text-decoration: none;
}

.manual-content {
  display: grid;
  gap: var(--space-xl);
  min-width: 0;
}

.manual-section {
  padding: 28px;
  border-radius: var(--radius-modal);
  scroll-margin-top: 88px;
}

.manual-section h2 {
  margin: 0 0 var(--space-sm);
  font-size: 1.4rem;
  letter-spacing: -0.02em;
}

.manual-summary {
  margin: 0 0 var(--space-md);
  color: var(--text-secondary);
}

.manual-steps {
  margin: 0 0 var(--space-lg);
  padding-left: 1.35rem;
  color: var(--text-primary);
  display: grid;
  gap: var(--space-xs);
}

.manual-media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-lg);
  align-items: start;
}

.manual-media-single {
  grid-template-columns: minmax(0, 1fr);
}

.manual-figure {
  margin: 0;
  display: grid;
  gap: var(--space-sm);
}

.manual-media-frame {
  border-radius: var(--radius-card);
  overflow: hidden;
  border: var(--hairline) solid var(--border-hairline);
  background: #060b14;
  box-shadow: var(--shadow-soft);
}

.manual-media-frame img,
.manual-video {
  display: block;
  width: 100%;
  height: auto;
  max-height: 620px;
  object-fit: contain;
  margin-inline: auto;
}

.manual-figure figcaption {
  color: var(--text-muted);
  font-size: 0.86rem;
  line-height: 1.45;
}

.settings-table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.settings-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}

.settings-table th,
.settings-table td {
  text-align: left;
  vertical-align: top;
  padding: var(--space-md);
  border-bottom: var(--hairline) solid var(--border-hairline);
}

.settings-table thead th {
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.settings-table tbody th {
  color: var(--text-primary);
  font-weight: 600;
  white-space: nowrap;
}

.settings-table tbody td {
  color: var(--text-secondary);
}

.settings-table tbody tr:last-child th,
.settings-table tbody tr:last-child td {
  border-bottom: none;
}

/* Footer */
.site-footer {
  margin-top: 64px;
  border-top: var(--hairline) solid var(--border-hairline);
  background: var(--bg-header);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  padding: 28px 0;
  color: var(--text-muted);
  font-size: 0.88rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-lg);
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: var(--min-touch);
  color: var(--text-secondary);
  font-weight: 500;
}

.footer-links a:hover {
  color: var(--color-accent-text);
}

/* Responsive */
@media (max-width: 960px) {
  .detail-hero {
    grid-template-columns: 1fr;
  }

  .manual-layout {
    grid-template-columns: 1fr;
  }

  .manual-toc {
    position: static;
  }

  .features-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .principles-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .container {
    padding-inline: var(--space-lg);
  }

  .hero {
    padding: 48px 0 32px;
  }

  .apps-grid,
  .info-grid,
  .features-grid {
    grid-template-columns: 1fr;
  }

  .settings-table tbody th {
    white-space: normal;
  }

  .nav-toggle {
    display: inline-flex;
  }

  .site-nav {
    display: none;
    position: absolute;
    left: var(--space-lg);
    right: var(--space-lg);
    top: calc(100% + var(--space-sm));
    flex-direction: column;
    align-items: stretch;
    padding: var(--space-sm);
    border-radius: var(--radius-card);
    border: var(--hairline) solid var(--border-strong);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-card);
  }

  .site-nav[data-open="true"] {
    display: flex;
  }

  .nav-link {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;
}
