// GENERATED FROM SPEC: openspec/specs/static-site-generator/spec.md — DO NOT EDIT MANUALLY
import { APPS, SITE_CONFIG, getAppBySlug } from "./data.mjs";
import {
  renderAppIconSvg,
  renderAppPreviewSvg,
  renderBrandMarkSvg,
} from "./icons.mjs";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeOrigin(origin) {
  const raw = typeof origin === "string" && origin.trim() ? origin.trim() : SITE_CONFIG.defaultOrigin;
  return raw.replace(/\/+$/, "");
}

function requireApp(slug) {
  const app = getAppBySlug(slug);
  if (!app) {
    throw new RangeError(`Unknown app slug: ${String(slug)}`);
  }
  return app;
}

export function renderLayout({
  title,
  description,
  canonicalPath = "/",
  origin = SITE_CONFIG.defaultOrigin,
  bodyHtml = "",
  currentNav = "",
}) {
  const safeOrigin = normalizeOrigin(origin);
  const normalizedPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${safeOrigin}${normalizedPath}`;
  const navHtml = SITE_CONFIG.navLinks
    .map((link) => {
      const currentAttr = currentNav === link.id ? ' aria-current="page"' : "";
      return `<a class="nav-link" href="${escapeHtml(link.href)}"${currentAttr}>${escapeHtml(link.label)}</a>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.brandName)}">
  <meta name="theme-color" content="#060b14">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="stylesheet" href="/assets/styles.css">
  <script>(function(){try{var t=localStorage.getItem("platenic.theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches){document.documentElement.dataset.theme="light";}}catch(e){}})();</script>
  <script src="/assets/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="/" aria-label="${escapeHtml(SITE_CONFIG.brandName)} home">
        ${renderBrandMarkSvg()}
        <span>${escapeHtml(SITE_CONFIG.brandName)}</span>
      </a>
      <div class="header-actions">
        <nav id="site-navigation" class="site-nav" aria-label="Primary navigation" data-nav-menu data-open="false">
          ${navHtml}
        </nav>
        <button type="button" class="icon-button" data-theme-toggle aria-pressed="false" aria-label="Switch to light theme">
          <span aria-hidden="true">&#9680;</span>
          <span data-theme-label>Dark</span>
        </button>
        <button type="button" class="icon-button nav-toggle" data-nav-toggle aria-controls="site-navigation" aria-expanded="false" aria-label="Toggle navigation menu">
          Menu
        </button>
      </div>
    </div>
  </header>
  <main id="main-content">
    ${bodyHtml}
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>&copy; ${new Date().getUTCFullYear()} ${escapeHtml(SITE_CONFIG.brandName)}. Built for Apple platforms with on-device privacy.</div>
      <div class="footer-links">
        <a href="/privacy/">Privacy</a>
        <a href="/terms/">Terms</a>
        <a href="/support/">Support</a>
        <a href="mailto:${escapeHtml(SITE_CONFIG.supportEmail)}">${escapeHtml(SITE_CONFIG.supportEmail)}</a>
        <a href="mailto:${escapeHtml(SITE_CONFIG.privacyEmail)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a>
        <a href="${escapeHtml(SITE_CONFIG.githubUrl)}">GitHub</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function renderAppCard(app) {
  const highlights = app.features
    .slice(0, 3)
    .map((feature) => `<li>${escapeHtml(feature.title)}</li>`)
    .join("");

  return `<article class="glass-card app-card" data-app-card data-platform="${escapeHtml(app.platform)}">
  <div class="app-card-head">
    <div class="app-icon-frame">${renderAppIconSvg(app.slug)}</div>
    <div class="app-card-meta">
      <div class="app-card-title-row">
        <h3>${escapeHtml(app.name)}</h3>
        <span class="badge badge-accent">${escapeHtml(app.platformLabel)}</span>
      </div>
      <p class="app-tagline">${escapeHtml(app.tagline)}</p>
    </div>
  </div>
  <p class="app-summary">${escapeHtml(app.summary)}</p>
  <ul class="feature-pills">${highlights}</ul>
  <div class="app-card-footer">
    <a class="btn btn-primary" href="${escapeHtml(app.routes.detail)}">Explore ${escapeHtml(app.name)}</a>
    <div class="inline-links">
      <a href="${escapeHtml(app.routes.manual)}">Manual</a>
      <a href="${escapeHtml(app.routes.privacy)}">Privacy</a>
      <a href="${escapeHtml(app.routes.support)}">Support</a>
    </div>
  </div>
</article>`;
}

export function renderHomePage({ origin = SITE_CONFIG.defaultOrigin } = {}) {
  const appCards = APPS.map(renderAppCard).join("\n");
  const totalCount = APPS.length;
  const bodyHtml = `
    <section class="hero">
      <div class="container">
        <span class="eyebrow">Independent Apple App Studio</span>
        <h1>Precision Apple apps built for clarity and privacy.</h1>
        <p class="hero-lead">${escapeHtml(SITE_CONFIG.description)} Calm, dependable tools crafted for iPhone, iPad, and Mac.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#applications">View Applications</a>
          <a class="btn btn-secondary" href="/privacy/">Privacy Commitment</a>
        </div>
      </div>
    </section>

    <section class="section" id="applications" aria-labelledby="applications-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="applications-heading">Applications</h2>
            <p class="section-subtitle">Native utilities crafted for iPhone, iPad, and Mac.</p>
          </div>
          <div class="filter-bar">
            <div class="filter-group" role="group" aria-label="Filter applications by platform">
              <button type="button" class="filter-btn" data-filter-platform="all" aria-pressed="true">All</button>
              <button type="button" class="filter-btn" data-filter-platform="ios" aria-pressed="false">iOS</button>
              <button type="button" class="filter-btn" data-filter-platform="macos" aria-pressed="false">macOS</button>
            </div>
            <p class="filter-status tabular-nums" data-filter-status aria-live="polite">Showing ${totalCount} apps</p>
          </div>
        </div>
        <div class="apps-grid">
          ${appCards}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="principles-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="principles-heading">Built on Three Principles</h2>
            <p class="section-subtitle">Every Platenic app follows the same architecture and privacy standard.</p>
          </div>
        </div>
        <div class="principles-grid">
          <div class="glass-card principle-card">
            <h3>On-Device Privacy</h3>
            <p>Processing stays on your hardware. No accounts, no tracking pixels, no analytics SDKs, and no personal data collection.</p>
          </div>
          <div class="glass-card principle-card">
            <h3>Native Apple Platforms</h3>
            <p>Focused Swift utilities engineered directly for iOS 26+ and macOS 26+ with App Sandbox, Dynamic Type, and dark/light support.</p>
          </div>
          <div class="glass-card principle-card">
            <h3>Unified Craft</h3>
            <p>A shared design language keeps spacing, translucent surfaces, legible readouts, and controls calm and predictable across apps.</p>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    canonicalPath: "/",
    origin,
    bodyHtml,
    currentNav: "apps",
  });
}

export function renderAppPage(slug, { origin = SITE_CONFIG.defaultOrigin } = {}) {
  const app = requireApp(slug);
  const featureCards = app.features
    .map(
      (feature) => `<div class="glass-card feature-card">
        <h3>${escapeHtml(feature.title)}</h3>
        <p>${escapeHtml(feature.description)}</p>
      </div>`
    )
    .join("\n");

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Apps</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(app.name)}</span>
      </nav>
      <section class="detail-hero">
        <div>
          <div class="detail-hero-head">
            <div class="app-icon-frame app-icon-lg">${renderAppIconSvg(app.slug)}</div>
            <div>
              <div class="badge-row">
                <span class="badge badge-accent">${escapeHtml(app.platformLabel)}</span>
                <span class="badge">${escapeHtml(app.category)}</span>
                <span class="badge badge-success">${escapeHtml(app.status)}</span>
              </div>
              <h1>${escapeHtml(app.name)}</h1>
              <p class="app-tagline">${escapeHtml(app.tagline)}</p>
            </div>
          </div>
          <p class="hero-lead">${escapeHtml(app.summary)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escapeHtml(app.routes.manual)}">User Manual</a>
            <a class="btn btn-secondary" href="${escapeHtml(app.routes.support)}">Support &amp; FAQ</a>
            <a class="btn btn-secondary" href="${escapeHtml(app.routes.privacy)}">Privacy Policy</a>
          </div>
        </div>
        <div class="preview-frame">
          ${renderAppPreviewSvg(app.slug)}
        </div>
      </section>
    </div>

    <section class="section" aria-labelledby="features-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="features-heading">Key Capabilities</h2>
            <p class="section-subtitle">Thoughtful details tailored for ${escapeHtml(app.name)}.</p>
          </div>
        </div>
        <div class="features-grid">
          ${featureCards}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container info-grid">
        <div class="glass-card callout-card">
          <h2>System Requirements</h2>
          <p>${escapeHtml(app.deviceRequirement)}</p>
        </div>
        <div class="glass-card callout-card">
          <h2>On-Device Privacy</h2>
          <p>${escapeHtml(app.privacySummary)}</p>
          <div class="inline-links">
            <a href="${escapeHtml(app.routes.privacy)}">Read ${escapeHtml(app.name)} Privacy Policy &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `${app.name} — ${SITE_CONFIG.brandName}`,
    description: app.summary,
    canonicalPath: app.routes.detail,
    origin,
    bodyHtml,
    currentNav: "apps",
  });
}

export function renderAppPrivacyPage(slug, { origin = SITE_CONFIG.defaultOrigin } = {}) {
  const app = requireApp(slug);
  const highlights = app.privacyHighlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const mailtoHref = `mailto:${SITE_CONFIG.privacyEmail}?subject=${encodeURIComponent(`${app.name} Privacy Question`)}`;

  let appSpecificHtml = "";
  if (app.slug === "gauge") {
    appSpecificHtml = `
        <section class="glass-card prose-card">
          <h2>Outbound Diagnostic Probes &amp; Third-Party Providers</h2>
          <p>To measure live connection quality, Platenic Gauge sends periodic UDP DNS root queries and HTTPS HEAD requests (with cookies disabled) to the following 6 public providers and 8 endpoints. Like any standard internet request, these providers receive your public IP address under their own privacy policies:</p>
          <ul class="prose-list">
            <li><strong>Cloudflare:</strong> <code>1.1.1.1:53</code> (DNS), <code>https://cp.cloudflare.com/generate_204</code> (HTTPS)</li>
            <li><strong>Google:</strong> <code>8.8.8.8:53</code> (DNS), <code>https://connectivitycheck.gstatic.com/generate_204</code> (HTTPS)</li>
            <li><strong>Quad9:</strong> <code>9.9.9.9:53</code> (DNS)</li>
            <li><strong>Cisco OpenDNS:</strong> <code>208.67.222.222:53</code> (DNS)</li>
            <li><strong>Apple:</strong> <code>https://captive.apple.com/hotspot-detect.html</code> (HTTPS)</li>
            <li><strong>Amazon AWS:</strong> <code>https://aws.amazon.com/favicon.ico</code> (HTTPS)</li>
          </ul>
        </section>`;
  } else if (app.slug === "guard") {
    appSpecificHtml = `
        <section class="glass-card prose-card">
          <h2>Local Storage, iCloud Backup &amp; Bluetooth Security</h2>
          <p>Recorded video clips remain strictly inside Platenic Guard&rsquo;s sandboxed local Event Library and are marked excluded from iCloud Backup (<code>isExcludedFromBackup = true</code>). Clips are removed if you uninstall the app unless exported via the system share sheet. Remote Bluetooth commands require encrypted OS-level pairing and bonding.</p>
        </section>`;
  } else if (app.slug === "ruler") {
    appSpecificHtml = `
        <section class="glass-card prose-card">
          <h2>Third-Party Open-Source Notices</h2>
          <p>Platenic Ruler includes third-party open-source notices accessible directly in-app under About &rarr; Third-Party Licenses.</p>
        </section>`;
  }

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Apps</a>
        <span aria-hidden="true">/</span>
        <a href="${escapeHtml(app.routes.detail)}">${escapeHtml(app.name)}</a>
        <span aria-hidden="true">/</span>
        <span>Privacy</span>
      </nav>
      <header class="page-header">
        <span class="badge badge-accent">${escapeHtml(app.platformLabel)}</span>
        <h1>${escapeHtml(app.name)} Privacy Policy</h1>
        <p class="hero-lead">${escapeHtml(app.privacySummary)}</p>
        <p class="section-subtitle">Effective Date: ${escapeHtml(SITE_CONFIG.effectiveDate)}</p>
      </header>
      <div class="prose-stack">
        <section class="glass-card prose-card">
          <h2>Data Collection Commitment</h2>
          <p>${escapeHtml(app.name)} collects zero personal data. ${escapeHtml(SITE_CONFIG.legalEntity)} does not operate user accounts, third-party analytics, advertising networks, or remote telemetry pipelines for ${escapeHtml(app.name)}.</p>
          <ul class="prose-list">${highlights}</ul>
        </section>
        ${appSpecificHtml}
        <section class="glass-card prose-card">
          <h2>Data Controller, Platform &amp; Hosting Disclosures</h2>
          <ul class="prose-list">
            <li><strong>Data Controller:</strong> ${escapeHtml(SITE_CONFIG.legalEntity)}, [TODO: Registered Postal Address].</li>
            <li><strong>Platform Scope:</strong> Applies to ${escapeHtml(app.name)} on ${escapeHtml(app.platformLabel)}. ${escapeHtml(app.deviceRequirement)}</li>
            <li><strong>Website Hosting:</strong> This website is hosted on GitHub Pages, which may process standard server access logs (such as IP address and request timestamp) to deliver pages securely.</li>
            <li><strong>Apple Services:</strong> App Store billing, TestFlight distribution, and opt-in OS crash diagnostics are governed by Apple&rsquo;s privacy policies.</li>
            <li><strong>Children&rsquo;s Privacy (COPPA):</strong> ${escapeHtml(app.name)} is not directed to children under 13 and collects no personal information from anyone.</li>
            <li><strong>Policy Updates:</strong> Changes will be posted here with an updated Effective Date.</li>
          </ul>
        </section>
        <section class="glass-card prose-card">
          <h2>Contact Regarding Privacy</h2>
          <p>If you have questions about how ${escapeHtml(app.name)} protects your privacy, contact us at <a href="${escapeHtml(mailtoHref)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a>.</p>
          <div class="contact-actions">
            <a class="btn btn-primary" href="${escapeHtml(mailtoHref)}">Email Privacy Team</a>
            <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(SITE_CONFIG.privacyEmail)}">Copy Email</button>
            <span class="filter-status" data-copy-feedback aria-live="polite"></span>
          </div>
        </section>
      </div>
    </div>
  `;

  return renderLayout({
    title: `${app.name} Privacy Policy — ${SITE_CONFIG.brandName}`,
    description: app.privacySummary,
    canonicalPath: app.routes.privacy,
    origin,
    bodyHtml,
    currentNav: "privacy",
  });
}

export function renderAppSupportPage(slug, { origin = SITE_CONFIG.defaultOrigin } = {}) {
  const app = requireApp(slug);
  const faqItems = app.faqs
    .map(
      (faq, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
        <summary>${escapeHtml(faq.question)}</summary>
        <p>${escapeHtml(faq.answer)}</p>
      </details>`
    )
    .join("\n");
  const mailtoHref = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(`${app.name} Support`)}`;

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Apps</a>
        <span aria-hidden="true">/</span>
        <a href="${escapeHtml(app.routes.detail)}">${escapeHtml(app.name)}</a>
        <span aria-hidden="true">/</span>
        <span>Support</span>
      </nav>
      <header class="page-header">
        <span class="badge badge-accent">${escapeHtml(app.platformLabel)}</span>
        <h1>${escapeHtml(app.name)} Support</h1>
        <p class="hero-lead">Help, system requirements, and frequently asked questions for ${escapeHtml(app.name)}.</p>
      </header>
      <div class="prose-stack">
        <section class="glass-card prose-card">
          <h2>System Requirements</h2>
          <p>${escapeHtml(app.deviceRequirement)}</p>
          <div class="inline-links">
            <a href="${escapeHtml(app.routes.manual)}">Open ${escapeHtml(app.name)} User Manual &rarr;</a>
          </div>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          <div class="faq-list">
            ${faqItems}
          </div>
        </section>
        <section class="glass-card prose-card">
          <h2>Contact Support &amp; Refunds</h2>
          <p>Need direct help with ${escapeHtml(app.name)}? Reach out to <a href="${escapeHtml(mailtoHref)}">${escapeHtml(SITE_CONFIG.supportEmail)}</a> and include your device model and OS version. We aim to respond within 2 business days.</p>
          <p>For App Store purchases or billing refunds, please use Apple&rsquo;s <a href="${escapeHtml(SITE_CONFIG.appleRefundUrl)}">Report a Problem</a> portal. To report a security issue privately, email <a href="mailto:${escapeHtml(SITE_CONFIG.privacyEmail)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a>.</p>
          <div class="contact-actions">
            <a class="btn btn-primary" href="${escapeHtml(mailtoHref)}">Email ${escapeHtml(app.name)} Support</a>
            <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(SITE_CONFIG.supportEmail)}">Copy Email</button>
            <span class="filter-status" data-copy-feedback aria-live="polite"></span>
          </div>
        </section>
      </div>
    </div>
  `;

  return renderLayout({
    title: `${app.name} Support — ${SITE_CONFIG.brandName}`,
    description: `Support, system requirements, and FAQs for ${app.name} by ${SITE_CONFIG.brandName}.`,
    canonicalPath: app.routes.support,
    origin,
    bodyHtml,
    currentNav: "support",
  });
}

function renderManualMedia(media) {
  if (media.kind === "animation") {
    return `<figure class="manual-figure">
      <div class="manual-media-frame">
        <video class="manual-video" data-manual-video autoplay loop muted playsinline controls preload="metadata" poster="${escapeHtml(media.files.poster)}" aria-label="${escapeHtml(media.alt)}">
          <source src="${escapeHtml(media.files.webm)}" type="video/webm">
          <source src="${escapeHtml(media.files.mp4)}" type="video/mp4">
        </video>
      </div>
      <figcaption>${escapeHtml(media.caption)}</figcaption>
    </figure>`;
  }

  return `<figure class="manual-figure">
    <div class="manual-media-frame">
      <img src="${escapeHtml(media.files.webp)}" alt="${escapeHtml(media.alt)}" loading="lazy" decoding="async">
    </div>
    <figcaption>${escapeHtml(media.caption)}</figcaption>
  </figure>`;
}

export function renderAppManualPage(slug, { origin = SITE_CONFIG.defaultOrigin } = {}) {
  const app = requireApp(slug);
  const { manual } = app;

  const tocLinks = manual.sections
    .map((section) => `<li><a href="#${escapeHtml(section.id)}">${escapeHtml(section.title)}</a></li>`)
    .join("");

  const sectionBlocks = manual.sections
    .map((section) => {
      const stepsHtml = section.steps
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join("");
      const mediaHtml = section.media.map(renderManualMedia).join("\n");
      return `<section id="${escapeHtml(section.id)}" class="glass-card manual-section" aria-labelledby="${escapeHtml(section.id)}-heading">
        <h2 id="${escapeHtml(section.id)}-heading">${escapeHtml(section.title)}</h2>
        <p class="manual-summary">${escapeHtml(section.summary)}</p>
        <ol class="manual-steps">${stepsHtml}</ol>
        <div class="manual-media-grid${section.media.length === 1 ? " manual-media-single" : ""}">
          ${mediaHtml}
        </div>
      </section>`;
    })
    .join("\n");

  const settingsRows = manual.settings
    .map(
      (setting) => `<tr>
        <th scope="row">${escapeHtml(setting.name)}</th>
        <td>${escapeHtml(setting.options)}</td>
        <td class="tabular-nums">${escapeHtml(setting.defaultValue)}</td>
        <td>${escapeHtml(setting.description)}</td>
      </tr>`
    )
    .join("\n");

  const tipsHtml = manual.tips
    .map((tip) => `<li>${escapeHtml(tip)}</li>`)
    .join("");

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Apps</a>
        <span aria-hidden="true">/</span>
        <a href="${escapeHtml(app.routes.detail)}">${escapeHtml(app.name)}</a>
        <span aria-hidden="true">/</span>
        <span>User Manual</span>
      </nav>
      <header class="page-header manual-header">
        <div class="detail-hero-head">
          <div class="app-icon-frame">${renderAppIconSvg(app.slug)}</div>
          <div>
            <div class="badge-row">
              <span class="badge badge-accent">${escapeHtml(app.platformLabel)}</span>
              <span class="badge">User Manual</span>
            </div>
            <h1>${escapeHtml(app.name)} User Manual</h1>
          </div>
        </div>
        <p class="hero-lead">${escapeHtml(manual.intro)}</p>
        <div class="hero-actions">
          <a class="btn btn-secondary" href="${escapeHtml(app.routes.detail)}">Back to ${escapeHtml(app.name)}</a>
          <a class="btn btn-secondary" href="${escapeHtml(app.routes.support)}">Support &amp; FAQ</a>
          <a class="btn btn-secondary" href="${escapeHtml(app.routes.privacy)}">Privacy Policy</a>
        </div>
      </header>

      <div class="manual-layout">
        <aside class="glass-card manual-toc">
          <h2>Contents</h2>
          <nav aria-label="Manual sections">
            <ol>
              ${tocLinks}
              <li><a href="#settings-reference">Settings &amp; Controls</a></li>
              <li><a href="#tips">Tips &amp; Best Practices</a></li>
            </ol>
          </nav>
        </aside>

        <div class="manual-content">
          ${sectionBlocks}

          <section id="settings-reference" class="glass-card manual-section" aria-labelledby="settings-reference-heading">
            <h2 id="settings-reference-heading">Settings &amp; Controls</h2>
            <p class="manual-summary">Every user-facing control, available option, default value, and behavior in ${escapeHtml(app.name)}.</p>
            <div class="settings-table-wrap">
              <table class="settings-table">
                <thead>
                  <tr>
                    <th scope="col">Setting</th>
                    <th scope="col">Options</th>
                    <th scope="col">Default</th>
                    <th scope="col">Effect</th>
                  </tr>
                </thead>
                <tbody>
                  ${settingsRows}
                </tbody>
              </table>
            </div>
          </section>

          <section id="tips" class="glass-card manual-section" aria-labelledby="tips-heading">
            <h2 id="tips-heading">Tips &amp; Best Practices</h2>
            <ul class="prose-list manual-tips">
              ${tipsHtml}
            </ul>
          </section>
        </div>
      </div>
    </div>
  `;

  return renderLayout({
    title: `${app.name} User Manual — ${SITE_CONFIG.brandName}`,
    description: manual.intro,
    canonicalPath: app.routes.manual,
    origin,
    bodyHtml,
    currentNav: "apps",
  });
}

export function renderCompanyPrivacyPage({ origin = SITE_CONFIG.defaultOrigin } = {}) {
  const appLinks = APPS.map(
    (app) => `<div class="glass-card callout-card">
      <h2>${escapeHtml(app.name)} (${escapeHtml(app.platformLabel)})</h2>
      <p>${escapeHtml(app.privacySummary)}</p>
      <div class="inline-links">
        <a href="${escapeHtml(app.routes.privacy)}">Read ${escapeHtml(app.name)} Privacy Policy &rarr;</a>
      </div>
    </div>`
  ).join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.privacyEmail}?subject=${encodeURIComponent("Platenic Privacy Inquiry")}`;

  const bodyHtml = `
    <div class="container">
      <header class="page-header">
        <span class="badge badge-success">Zero Tracking</span>
        <h1>Platenic Privacy Policy</h1>
        <p class="hero-lead">Platenic applications are designed from the ground up to process data on your device and never collect personal information.</p>
        <p class="section-subtitle">Effective Date: ${escapeHtml(SITE_CONFIG.effectiveDate)}</p>
      </header>
      <div class="prose-stack">
        <section class="glass-card prose-card">
          <h2>Website, Hosting &amp; Legal Disclosures</h2>
          <p>This website is served as static files via GitHub Pages with no cookies, no tracking scripts, and no third-party advertising or analytics. Your light/dark theme preference is stored only in your browser&rsquo;s local storage. GitHub Pages may process standard server access logs to serve pages reliably.</p>
          <ul class="prose-list">
            <li><strong>Data Controller:</strong> ${escapeHtml(SITE_CONFIG.legalEntity)}, [TODO: Registered Postal Address].</li>
            <li><strong>Apple Services:</strong> App Store billing, TestFlight beta builds, and opt-in OS crash diagnostics are handled by Apple under Apple&rsquo;s privacy policies.</li>
            <li><strong>Children&rsquo;s Privacy (COPPA):</strong> Platenic apps and this website are not directed to children under 13 and collect no personal information.</li>
            <li><strong>Policy Updates:</strong> Updates will be published here with a revised Effective Date.</li>
          </ul>
        </section>
        <section class="info-grid">
          ${appLinks}
        </section>
        <section class="glass-card prose-card">
          <h2>Privacy Contact</h2>
          <p>Questions about privacy across any Platenic app or this website can be sent to <a href="${escapeHtml(mailtoHref)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a>.</p>
          <div class="contact-actions">
            <a class="btn btn-primary" href="${escapeHtml(mailtoHref)}">Email Privacy Team</a>
            <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(SITE_CONFIG.privacyEmail)}">Copy Email</button>
            <span class="filter-status" data-copy-feedback aria-live="polite"></span>
          </div>
        </section>
      </div>
    </div>
  `;

  return renderLayout({
    title: `Privacy Policy — ${SITE_CONFIG.brandName}`,
    description: "Privacy policies for Platenic applications and website.",
    canonicalPath: "/privacy/",
    origin,
    bodyHtml,
    currentNav: "privacy",
  });
}

export function renderCompanySupportPage({ origin = SITE_CONFIG.defaultOrigin } = {}) {
  const appCards = APPS.map(
    (app) => `<div class="glass-card callout-card">
      <h2>${escapeHtml(app.name)} (${escapeHtml(app.platformLabel)})</h2>
      <p>${escapeHtml(app.deviceRequirement)}</p>
      <div class="inline-links">
        <a href="${escapeHtml(app.routes.support)}">${escapeHtml(app.name)} Support &amp; FAQ &rarr;</a>
      </div>
    </div>`
  ).join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent("Platenic Support")}`;

  const bodyHtml = `
    <div class="container">
      <header class="page-header">
        <span class="badge badge-accent">Support</span>
        <h1>Platenic Support</h1>
        <p class="hero-lead">Find system requirements, FAQs, and direct contact options for every Platenic app.</p>
      </header>
      <div class="prose-stack">
        <section class="info-grid">
          ${appCards}
        </section>
        <section class="glass-card prose-card">
          <h2>Direct Contact &amp; Refunds</h2>
          <p>For general inquiries, bug reports, or feedback, email us at <a href="${escapeHtml(mailtoHref)}">${escapeHtml(SITE_CONFIG.supportEmail)}</a> (typical response within 2 business days).</p>
          <p>For App Store billing or refund requests, use Apple&rsquo;s <a href="${escapeHtml(SITE_CONFIG.appleRefundUrl)}">Report a Problem</a> portal. For security or privacy reports, email <a href="mailto:${escapeHtml(SITE_CONFIG.privacyEmail)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a>.</p>
          <div class="contact-actions">
            <a class="btn btn-primary" href="${escapeHtml(mailtoHref)}">Email Support</a>
            <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(SITE_CONFIG.supportEmail)}">Copy Email</button>
            <span class="filter-status" data-copy-feedback aria-live="polite"></span>
          </div>
        </section>
      </div>
    </div>
  `;

  return renderLayout({
    title: `Support — ${SITE_CONFIG.brandName}`,
    description: "Support resources and contact details for Platenic applications.",
    canonicalPath: "/support/",
    origin,
    bodyHtml,
    currentNav: "support",
  });
}

export function renderTermsPage({ origin = SITE_CONFIG.defaultOrigin } = {}) {
  const bodyHtml = `
    <div class="container">
      <header class="page-header">
        <span class="badge badge-accent">Legal</span>
        <h1>Terms of Use &amp; Disclaimers</h1>
        <p class="hero-lead">Supplemental terms, app-specific disclaimers, and legal notice for Platenic applications.</p>
        <p class="section-subtitle">Effective Date: ${escapeHtml(SITE_CONFIG.effectiveDate)}</p>
      </header>
      <div class="prose-stack">
        <section class="glass-card prose-card">
          <h2>App Store License Agreement (EULA)</h2>
          <p>Downloads and purchases of Platenic applications through the Apple App Store are governed by <a href="${escapeHtml(SITE_CONFIG.appleEulaUrl)}">Apple&rsquo;s Standard Licensed Application End User License Agreement (EULA)</a>, supplemented by the terms and disclaimers on this page.</p>
        </section>
        <section class="glass-card prose-card">
          <h2>Per-App Disclaimers</h2>
          <ul class="prose-list">
            <li><strong>Platenic Ruler:</strong> Measurements are estimates for reference and informational use only. Do not rely on Platenic Ruler for medical, clinical, architectural, structural engineering, legal, or safety-critical purposes. Open-source third-party notices are available in-app under About &rarr; Third-Party Licenses.</li>
            <li><strong>Platenic Guard:</strong> You are solely responsible for complying with all applicable laws regarding video/audio recording, signage, surveillance, and two-party consent. Platenic Guard is not a certified alarm, security monitoring, or life-safety system. Recorded clips are excluded from iCloud Backup and are lost upon app uninstall unless exported.</li>
            <li><strong>Platenic Stage:</strong> Once composited video is sent to third-party apps (such as Zoom, FaceTime, Teams, Meet, Discord, or OBS), those apps&rsquo; own privacy policies govern transmission and recording. Compatibility across future external app updates is not guaranteed.</li>
            <li><strong>Platenic Gauge:</strong> Connection quality scores and latency readings are point-in-time estimates against public endpoints and do not constitute an ISP SLA measurement or availability guarantee.</li>
          </ul>
        </section>
        <section class="glass-card prose-card">
          <h2>Legal Notice &amp; EU DSA Trader Information</h2>
          <ul class="prose-list">
            <li><strong>Legal Entity:</strong> ${escapeHtml(SITE_CONFIG.legalEntity)}</li>
            <li><strong>Registered Postal Address:</strong> [TODO: Registered Postal Address]</li>
            <li><strong>Business Telephone:</strong> [TODO: Business Telephone Number]</li>
            <li><strong>Support Email:</strong> <a href="mailto:${escapeHtml(SITE_CONFIG.supportEmail)}">${escapeHtml(SITE_CONFIG.supportEmail)}</a></li>
            <li><strong>Privacy Email:</strong> <a href="mailto:${escapeHtml(SITE_CONFIG.privacyEmail)}">${escapeHtml(SITE_CONFIG.privacyEmail)}</a></li>
          </ul>
        </section>
      </div>
    </div>
  `;

  return renderLayout({
    title: `Terms of Use & Disclaimers — ${SITE_CONFIG.brandName}`,
    description: "Apple Standard EULA supplement, per-app disclaimers, and legal notice for Platenic applications.",
    canonicalPath: "/terms/",
    origin,
    bodyHtml,
    currentNav: "",
  });
}

export function renderNotFoundPage({ origin = SITE_CONFIG.defaultOrigin } = {}) {
  const bodyHtml = `
    <div class="container">
      <section class="glass-card not-found-card">
        <p class="not-found-code tabular-nums">404</p>
        <h1>Page not found</h1>
        <p class="hero-lead">The page you requested does not exist or may have moved.</p>
        <div class="hero-actions" style="justify-content:center;">
          <a class="btn btn-primary" href="/">Back to Apps</a>
          <a class="btn btn-secondary" href="/support/">Get Support</a>
        </div>
      </section>
    </div>
  `;

  return renderLayout({
    title: `Page Not Found — ${SITE_CONFIG.brandName}`,
    description: "The requested page could not be found.",
    canonicalPath: "/404.html",
    origin,
    bodyHtml,
    currentNav: "",
  });
}
