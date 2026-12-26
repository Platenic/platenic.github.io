// GENERATED FROM SPEC: openspec/specs/static-site-generator/spec.md — DO NOT EDIT MANUALLY
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { buildSite } from "../src/site/build.mjs";
import { APPS, SITE_CONFIG, getAppBySlug } from "../src/site/data.mjs";
import { renderAppIconSvg, renderAppPreviewSvg } from "../src/site/icons.mjs";
import {
  escapeHtml,
  renderAppManualPage,
  renderAppPage,
  renderAppPrivacyPage,
  renderAppSupportPage,
  renderCompanyPrivacyPage,
  renderCompanySupportPage,
  renderHomePage,
  renderLayout,
  renderNotFoundPage,
  renderTermsPage,
} from "../src/site/render.mjs";

test("[SITE-001] escapeHtml and renderLayout produce safe accessible HTML shells", () => {
  assert.equal(
    escapeHtml('<script>"a" & \'b\'</script>'),
    "&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;"
  );

  const html = renderLayout({
    title: "Platenic",
    description: "Apple apps",
    canonicalPath: "/",
    origin: "https://platenic.com",
    bodyHtml: "<p>Hello</p>",
    currentNav: "apps",
  });

  assert.ok(html.startsWith("<!DOCTYPE html>"));
  for (const snippet of [
    '<meta name="viewport"',
    '<link rel="canonical" href="https://platenic.com/">',
    'property="og:title"',
    'property="og:description"',
    'property="og:type"',
    'property="og:url"',
    'href="/assets/favicon.svg"',
    'href="/assets/styles.css"',
    'src="/assets/site.js" defer',
    'localStorage.getItem("platenic.theme")',
    'href="#main-content"',
    '<main id="main-content">',
    'href="/terms/"',
    "support@platenic.com",
    "privacy@platenic.com",
    "https://github.com/Platenic",
  ]) {
    assert.ok(html.includes(snippet), `Layout missing snippet: ${snippet}`);
  }
});

test("[SITE-002] renderHomePage emits filterable app cards and company principles", () => {
  const html = renderHomePage({ origin: "https://platenic.com" });
  for (const snippet of [
    'data-filter-platform="all"',
    'data-filter-platform="ios"',
    'data-filter-platform="macos"',
    "data-filter-status",
    'data-platform="ios"',
    'data-platform="macos"',
    'href="/ruler/"',
    'href="/ruler/manual/"',
    'href="/ruler/privacy/"',
    'href="/ruler/support/"',
    'href="/gauge/"',
    'href="/gauge/manual/"',
    'href="/gauge/privacy/"',
    'href="/gauge/support/"',
    'href="/stage/"',
    'href="/stage/manual/"',
    'href="/stage/privacy/"',
    'href="/stage/support/"',
    'href="/guard/"',
    'href="/guard/manual/"',
    'href="/guard/privacy/"',
    'href="/guard/support/"',
    "On-Device Privacy",
    "Native Apple Platforms",
    "Unified Craft",
  ]) {
    assert.ok(html.includes(snippet), `Home page missing snippet: ${snippet}`);
  }
  const cardMatches = html.match(/data-app-card/g) ?? [];
  assert.equal(cardMatches.length, 4);
});

test("[SITE-003] renderAppPage renders complete Ruler, Gauge, Stage, and Guard detail pages", () => {
  for (const slug of ["ruler", "gauge", "stage", "guard"]) {
    const app = getAppBySlug(slug);
    const html = renderAppPage(slug, { origin: "https://platenic.com" });
    assert.ok(html.includes(app.deviceRequirement));
    assert.ok(html.includes(app.privacySummary));
    assert.ok(html.includes(`href="${app.routes.manual}"`));
    assert.ok(html.includes(`href="${app.routes.privacy}"`));
    assert.ok(html.includes(`href="${app.routes.support}"`));
    assert.ok(html.includes(renderAppIconSvg(slug)), `Missing app icon SVG for ${slug}`);
    assert.ok(html.includes(renderAppPreviewSvg(slug)), `Missing app preview SVG for ${slug}`);
    for (const feature of app.features) {
      assert.ok(html.includes(escapeHtml(feature.title)), `Missing feature title: ${feature.title}`);
    }
  }
  assert.throws(() => renderAppPage("nonexistent"), RangeError);
});

test("[SITE-004] Compliance privacy, support, terms, company, and 404 pages satisfy App Store rules", () => {
  for (const slug of ["ruler", "gauge", "stage", "guard"]) {
    const app = getAppBySlug(slug);
    const privacy = renderAppPrivacyPage(slug, { origin: "https://platenic.com" });
    assert.ok(privacy.includes(app.privacySummary));
    assert.match(privacy, /zero personal data|does not collect/i);
    assert.ok(privacy.includes("Effective Date: 2026-12-26"));
    assert.ok(privacy.includes("Children"));
    assert.ok(privacy.includes("GitHub Pages"));
    assert.ok(privacy.includes(app.platformLabel));
    assert.ok(privacy.includes("privacy@platenic.com"));

    if (slug === "gauge") {
      for (const endpoint of [
        "1.1.1.1:53",
        "cp.cloudflare.com",
        "8.8.8.8:53",
        "connectivitycheck.gstatic.com",
        "9.9.9.9:53",
        "208.67.222.222:53",
        "captive.apple.com",
        "aws.amazon.com",
      ]) {
        assert.ok(privacy.includes(endpoint), `Gauge privacy page missing endpoint: ${endpoint}`);
      }
    }
    if (slug === "guard") {
      assert.ok(privacy.includes("iCloud Backup"));
      assert.match(privacy, /encrypted/i);
    }
    if (slug === "ruler") {
      assert.ok(privacy.includes("Third-Party Licenses"));
    }

    const support = renderAppSupportPage(slug, { origin: "https://platenic.com" });
    assert.ok(support.includes(app.deviceRequirement));
    assert.ok(support.includes(`href="${app.routes.manual}"`));
    assert.ok(support.includes("https://reportaproblem.apple.com"));
    for (const faq of app.faqs) {
      assert.ok(support.includes(faq.question), `Missing FAQ question: ${faq.question}`);
    }
    assert.ok(support.includes(`mailto:support@platenic.com?subject=${encodeURIComponent(`${app.name} Support`)}`));
    assert.ok(support.includes('data-copy-email="support@platenic.com"'));
  }

  assert.throws(() => renderAppPrivacyPage("missing"), RangeError);
  assert.throws(() => renderAppSupportPage("missing"), RangeError);

  const companyPrivacy = renderCompanyPrivacyPage();
  assert.ok(companyPrivacy.includes('href="/ruler/privacy/"'));
  assert.ok(companyPrivacy.includes('href="/gauge/privacy/"'));
  assert.ok(companyPrivacy.includes('href="/stage/privacy/"'));
  assert.ok(companyPrivacy.includes('href="/guard/privacy/"'));

  const companySupport = renderCompanySupportPage();
  assert.ok(companySupport.includes('href="/ruler/support/"'));
  assert.ok(companySupport.includes('href="/gauge/support/"'));
  assert.ok(companySupport.includes('href="/stage/support/"'));
  assert.ok(companySupport.includes('href="/guard/support/"'));
  assert.ok(companySupport.includes("https://reportaproblem.apple.com"));
  assert.ok(companySupport.includes('data-copy-email="support@platenic.com"'));

  const terms = renderTermsPage();
  assert.ok(terms.includes(SITE_CONFIG.appleEulaUrl));
  for (const label of ["Platenic Ruler", "Platenic Guard", "Platenic Stage", "Platenic Gauge", "[TODO:"]) {
    assert.ok(terms.includes(label), `Terms page missing ${label}`);
  }

  const notFound = renderNotFoundPage();
  assert.ok(notFound.includes('href="/"'));
  assert.ok(notFound.includes('href="/support/"'));
});

test("[SITE-006] renderAppManualPage renders TOC, dark-mode media, settings table, and rejects unknown slugs", () => {
  for (const slug of ["ruler", "gauge", "stage", "guard"]) {
    const app = getAppBySlug(slug);
    const html = renderAppManualPage(slug, { origin: "https://platenic.com" });
    assert.ok(html.includes('aria-label="Manual sections"'));
    assert.ok(html.includes('<table class="settings-table">'));
    assert.ok(html.includes('<figure class="manual-figure">'));
    assert.ok(html.includes("data-manual-video"));
    for (const attr of ["autoplay", "loop", "muted", "playsinline", "controls", "poster=", "video/webm", "video/mp4"]) {
      assert.ok(html.includes(attr), `Manual page for ${slug} missing ${attr}`);
    }
    for (const section of app.manual.sections) {
      assert.ok(html.includes(`id="${section.id}"`), `Missing section id ${section.id}`);
      assert.ok(html.includes(escapeHtml(section.title)), `Missing section title ${section.title}`);
    }
    for (const setting of app.manual.settings) {
      assert.ok(html.includes(escapeHtml(setting.name)), `Missing setting name ${setting.name}`);
      assert.ok(html.includes(escapeHtml(setting.defaultValue)), `Missing setting default ${setting.defaultValue}`);
    }
    assert.ok(html.includes(`href="${app.routes.detail}"`));
    assert.ok(html.includes(`href="${app.routes.privacy}"`));
    assert.ok(html.includes(`href="${app.routes.support}"`));
  }
  assert.throws(() => renderAppManualPage("nonexistent"), RangeError);
});

test("[SITE-005] buildSite is deterministic, link-verified, and supports CLI flags", async () => {
  const dirA = mkdtempSync(path.join(tmpdir(), "platenic-site-a-"));
  const dirB = mkdtempSync(path.join(tmpdir(), "platenic-site-b-"));
  const dirCli = mkdtempSync(path.join(tmpdir(), "platenic-site-cli-"));

  try {
    const resA = await buildSite({ outDir: dirA, origin: "https://platenic.com/" });
    const resB = await buildSite({ outDir: dirB, origin: "https://platenic.com" });

    const expectedCoreFiles = [
      ".nojekyll",
      "404.html",
      "assets/favicon.svg",
      "assets/site.js",
      "assets/styles.css",
      "gauge/index.html",
      "gauge/manual/index.html",
      "gauge/privacy/index.html",
      "gauge/support/index.html",
      "guard/index.html",
      "guard/manual/index.html",
      "guard/privacy/index.html",
      "guard/support/index.html",
      "index.html",
      "privacy/index.html",
      "robots.txt",
      "ruler/index.html",
      "ruler/manual/index.html",
      "ruler/privacy/index.html",
      "ruler/support/index.html",
      "sitemap.xml",
      "stage/index.html",
      "stage/manual/index.html",
      "stage/privacy/index.html",
      "stage/support/index.html",
      "support/index.html",
      "terms/index.html",
    ];
    for (const rel of expectedCoreFiles) {
      assert.ok(resA.files.includes(rel), `Missing core file ${rel}`);
    }
    assert.deepEqual(resA.files, resB.files);
    assert.deepEqual(resA.files, [...resA.files].sort());
    assert.ok(resA.files.some((f) => f.startsWith("assets/manual/") && f.endsWith(".webp")));

    for (const rel of resA.files) {
      assert.equal(
        Buffer.compare(readFileSync(path.join(dirA, rel)), readFileSync(path.join(dirB, rel))),
        0,
        `Non-deterministic output for ${rel}`
      );
    }

    const robots = readFileSync(path.join(dirA, "robots.txt"), "utf8");
    assert.ok(robots.includes("Sitemap: https://platenic.com/sitemap.xml"));
    assert.equal(robots.includes("//sitemap.xml"), false);

    const sitemap = readFileSync(path.join(dirA, "sitemap.xml"), "utf8");
    assert.equal(sitemap.includes("/404.html"), false);
    const expectedRoutes = ["/", "/privacy/", "/support/", "/terms/", ...APPS.flatMap((a) => Object.values(a.routes))];
    assert.equal(expectedRoutes.length, 20);
    for (const route of expectedRoutes) {
      assert.ok(sitemap.includes(`<loc>https://platenic.com${route}</loc>`), `Sitemap missing ${route}`);
    }

    // Verify all root-relative internal href/src/poster references resolve in dirA
    const linkPattern = /(?:href|src|poster)="(\/[^"#?]*)"/g;
    for (const rel of resA.files.filter((f) => f.endsWith(".html"))) {
      const content = readFileSync(path.join(dirA, rel), "utf8");
      for (const match of content.matchAll(linkPattern)) {
        const target = match[1];
        const candidate = target.endsWith("/")
          ? path.join(dirA, target.slice(1), "index.html")
          : path.join(dirA, target.slice(1));
        assert.equal(existsSync(candidate), true, `Broken link ${target} in ${rel}`);
      }
    }

    // Test CLI invocation with custom --out and --origin
    execFileSync(
      process.execPath,
      ["src/site/build.mjs", "--out", dirCli, "--origin", "https://platenic.com"],
      { stdio: "pipe" }
    );
    const cliRobots = readFileSync(path.join(dirCli, "robots.txt"), "utf8");
    assert.ok(cliRobots.includes("Sitemap: https://platenic.com/sitemap.xml"));
    for (const rel of expectedCoreFiles) {
      assert.equal(existsSync(path.join(dirCli, rel)), true, `CLI build missing ${rel}`);
    }
  } finally {
    rmSync(dirA, { recursive: true, force: true });
    rmSync(dirB, { recursive: true, force: true });
    rmSync(dirCli, { recursive: true, force: true });
  }
});
