// GENERATED FROM SPEC: openspec/specs/portfolio-catalog/spec.md — DO NOT EDIT MANUALLY
import assert from "node:assert/strict";
import test from "node:test";
import { APPS, SITE_CONFIG, filterAppsByPlatform, getAppBySlug } from "../src/site/data.mjs";
import {
  renderAppIconSvg,
  renderAppPreviewSvg,
  renderBrandMarkSvg,
  renderFaviconSvg,
} from "../src/site/icons.mjs";

test("[CAT-001] SITE_CONFIG exposes frozen canonical Platenic metadata and nav links", () => {
  assert.equal(SITE_CONFIG.brandName, "Platenic");
  assert.equal(typeof SITE_CONFIG.tagline, "string");
  assert.ok(SITE_CONFIG.tagline.length > 0);
  assert.equal(typeof SITE_CONFIG.description, "string");
  assert.ok(SITE_CONFIG.description.length > 0);
  assert.equal(SITE_CONFIG.defaultOrigin, "https://platenic.github.io");
  assert.equal(SITE_CONFIG.plannedCustomDomain, "platenic.com");
  assert.equal(SITE_CONFIG.supportEmail, "support@platenic.com");
  assert.equal(SITE_CONFIG.privacyEmail, "privacy@platenic.com");
  assert.equal(SITE_CONFIG.githubUrl, "https://github.com/Platenic");
  assert.equal(Object.isFrozen(SITE_CONFIG), true);
  assert.equal(Object.isFrozen(SITE_CONFIG.navLinks), true);
  assert.deepEqual(SITE_CONFIG.navLinks, [
    { id: "apps", label: "Apps", href: "/" },
    { id: "privacy", label: "Privacy", href: "/privacy/" },
    { id: "support", label: "Support", href: "/support/" },
  ]);
});

test("[CAT-002] APPS registry, lookup, and platform filters match compliance disclosures", () => {
  assert.equal(Object.isFrozen(APPS), true);
  assert.deepEqual(
    APPS.map((a) => a.slug),
    ["ruler", "gauge", "stage", "sentry"]
  );

  const ruler = getAppBySlug("  RULER ");
  assert.ok(ruler);
  assert.equal(ruler.platform, "ios");
  assert.equal(ruler.platformLabel, "iOS 26+");
  assert.equal(
    ruler.deviceRequirement,
    "Requires an iPhone Pro or iPad Pro equipped with a LiDAR Scanner running iOS 26 or later."
  );
  assert.equal(
    ruler.privacySummary,
    "All camera frames, depth maps, and measurements are processed entirely on-device. Ruler does not track you or collect personal data."
  );
  assert.deepEqual(ruler.routes, {
    detail: "/ruler/",
    manual: "/ruler/manual/",
    privacy: "/ruler/privacy/",
    support: "/ruler/support/",
  });

  const gauge = getAppBySlug("gauge");
  assert.ok(gauge);
  assert.equal(gauge.platform, "macos");
  assert.equal(gauge.platformLabel, "macOS 26+");
  assert.equal(
    gauge.deviceRequirement,
    "Gauge requires a Mac with Apple silicon running macOS 26 or later."
  );
  assert.equal(
    gauge.privacySummary,
    "All data is processed on-device. Gauge does not track you or collect personal data."
  );
  assert.deepEqual(gauge.routes, {
    detail: "/gauge/",
    manual: "/gauge/manual/",
    privacy: "/gauge/privacy/",
    support: "/gauge/support/",
  });

  const stage = getAppBySlug("stage");
  assert.ok(stage);
  assert.equal(stage.platform, "macos");
  assert.equal(stage.platformLabel, "macOS 26+");
  assert.equal(stage.category, "Video");
  assert.equal(
    stage.deviceRequirement,
    "Stage requires a Mac with Apple silicon running macOS 26 or later."
  );
  assert.equal(
    stage.privacySummary,
    "All camera frames, face tracking, and virtual overlays are processed strictly on-device. Stage does not track you or collect personal data."
  );
  assert.deepEqual(stage.routes, {
    detail: "/stage/",
    manual: "/stage/manual/",
    privacy: "/stage/privacy/",
    support: "/stage/support/",
  });

  const sentry = getAppBySlug("sentry");
  assert.ok(sentry);
  assert.equal(sentry.platform, "ios");
  assert.equal(sentry.platformLabel, "iOS 26+");
  assert.equal(sentry.category, "Utilities");
  assert.equal(
    sentry.deviceRequirement,
    "Sentry requires an iPhone or iPad with a built-in video camera running iOS 26 or later."
  );
  assert.equal(
    sentry.privacySummary,
    "All camera frames, motion detection, and Bluetooth triggers run strictly on-device with zero cloud uploads or tracking. Recorded clips stay inside your local in-app Event Library and Sentry never accesses Apple Photos."
  );
  assert.deepEqual(sentry.routes, {
    detail: "/sentry/",
    manual: "/sentry/manual/",
    privacy: "/sentry/privacy/",
    support: "/sentry/support/",
  });

  for (const app of APPS) {
    for (const key of ["slug", "name", "tagline", "summary", "platform", "platformLabel", "category", "deviceRequirement", "privacySummary", "status"]) {
      assert.equal(typeof app[key], "string", `Expected string ${key} on ${app.slug}`);
      assert.ok(app[key].length > 0, `Expected non-empty ${key} on ${app.slug}`);
    }
    assert.ok(app.features.length >= 4);
    for (const feature of app.features) {
      assert.equal(typeof feature.title, "string");
      assert.equal(typeof feature.description, "string");
      assert.equal(Object.isFrozen(feature), true);
    }
    assert.ok(app.privacyHighlights.length >= 3);
    assert.equal(Object.isFrozen(app.privacyHighlights), true);
    assert.ok(app.faqs.length >= 3);
    for (const faq of app.faqs) {
      assert.equal(typeof faq.question, "string");
      assert.equal(typeof faq.answer, "string");
      assert.equal(Object.isFrozen(faq), true);
    }
    assert.equal(Object.isFrozen(app), true);
    assert.equal(Object.isFrozen(app.routes), true);
    assert.equal(Object.isFrozen(app.manual), true);
    assert.equal(typeof app.manual.intro, "string");
    assert.ok(app.manual.intro.length > 0);
    assert.equal(Object.isFrozen(app.manual.sections), true);
    assert.ok(app.manual.sections.length >= 3);
    for (const section of app.manual.sections) {
      assert.equal(Object.isFrozen(section), true);
      assert.equal(typeof section.id, "string");
      assert.equal(typeof section.title, "string");
      assert.equal(typeof section.summary, "string");
      assert.ok(Array.isArray(section.steps) && section.steps.length > 0);
      assert.ok(Array.isArray(section.media) && section.media.length > 0);
      for (const media of section.media) {
        assert.equal(Object.isFrozen(media), true);
        if (media.kind === "screenshot") {
          assert.ok(media.files.webp.startsWith(`/assets/manual/${app.slug}/`));
        } else if (media.kind === "animation") {
          assert.ok(media.files.mp4.startsWith(`/assets/manual/${app.slug}/`));
          assert.ok(media.files.webm.startsWith(`/assets/manual/${app.slug}/`));
          assert.ok(media.files.poster.startsWith(`/assets/manual/${app.slug}/`));
        } else {
          assert.fail(`Unexpected media kind ${media.kind} on ${app.slug}`);
        }
      }
    }
    assert.equal(Object.isFrozen(app.manual.settings), true);
    assert.ok(app.manual.settings.length >= 3);
    for (const setting of app.manual.settings) {
      assert.equal(Object.isFrozen(setting), true);
      for (const field of ["name", "options", "defaultValue", "description"]) {
        assert.equal(typeof setting[field], "string");
        assert.ok(setting[field].length > 0);
      }
    }
    assert.equal(Object.isFrozen(app.manual.tips), true);
    assert.ok(app.manual.tips.length > 0);
  }

  assert.equal(getAppBySlug("unknown"), null);
  assert.equal(getAppBySlug(null), null);
  assert.equal(getAppBySlug(""), null);

  assert.equal(filterAppsByPlatform("all").length, 4);
  assert.deepEqual(
    filterAppsByPlatform("  iOS ").map((a) => a.slug),
    ["ruler", "sentry"]
  );
  assert.deepEqual(
    filterAppsByPlatform("MACOS").map((a) => a.slug),
    ["gauge", "stage"]
  );
  assert.deepEqual(filterAppsByPlatform("linux"), []);
  assert.deepEqual(filterAppsByPlatform(null), []);
});

test("[CAT-002] Ruler copy avoids internal jargon and Gauge covers core diagnostics", () => {
  const rulerText = JSON.stringify(getAppBySlug("ruler"));
  assert.match(rulerText, /3D cuboid/i);
  assert.match(rulerText, /two-sided/i);
  assert.match(rulerText, /standoff handles/i);
  assert.match(rulerText, /metric/i);
  assert.match(rulerText, /imperial/i);
  assert.match(rulerText, /uncertainty/i);
  assert.match(rulerText, /axis focus/i);
  assert.match(rulerText, /tap-to-copy/i);
  for (const forbidden of ["SAM 2.1", "Core ML", "bundle-coreml-model", "Raycast", "2D only", "Box Detection"]) {
    assert.equal(rulerText.includes(forbidden), false, `Forbidden jargon found: ${forbidden}`);
  }

  const gaugeText = JSON.stringify(getAppBySlug("gauge"));
  for (const tier of ["Offline", "Poor", "Fair", "Good", "Excellent"]) {
    assert.equal(gaugeText.includes(tier), true, `Missing Gauge tier: ${tier}`);
  }
  assert.match(gaugeText, /0–100/);
  assert.match(gaugeText, /UDP.*53/i);
  assert.match(gaugeText, /HTTPS HEAD/i);
  assert.match(gaugeText, /popover/i);
  assert.match(gaugeText, /Pause/);
  assert.match(gaugeText, /Resume/);
  assert.match(gaugeText, /Refresh/);

  const stageText = JSON.stringify(getAppBySlug("stage"));
  for (const term of ["Platenic Stage Camera", "Eyes", "Hair", "Ears", "Body", "Freeze Frame", "Privacy Cover"]) {
    assert.equal(stageText.includes(term), true, `Missing Stage term: ${term}`);
  }
  assert.match(stageText, /virtual audio is not included/i);

  const sentryText = JSON.stringify(getAppBySlug("sentry"));
  for (const term of ["motion detection", "Bluetooth Low Energy", "BLE", "Remote Mode", "Event Library", "Apple Photos"]) {
    assert.equal(sentryText.includes(term), true, `Missing Sentry term: ${term}`);
  }
  assert.match(sentryText, /motion-extended/i);
  assert.match(sentryText, /fixed/i);
});

test("[CAT-003] Bespoke SVG graphics are valid, self-contained, distinct, and reject unknown slugs", () => {
  const brand = renderBrandMarkSvg().trim();
  const favicon = renderFaviconSvg().trim();
  const rulerIcon = renderAppIconSvg("ruler").trim();
  const gaugeIcon = renderAppIconSvg("gauge").trim();
  const stageIcon = renderAppIconSvg("stage").trim();
  const sentryIcon = renderAppIconSvg("sentry").trim();
  const rulerPreview = renderAppPreviewSvg("ruler").trim();
  const gaugePreview = renderAppPreviewSvg("gauge").trim();
  const stagePreview = renderAppPreviewSvg("stage").trim();
  const sentryPreview = renderAppPreviewSvg("sentry").trim();

  for (const svg of [brand, favicon, rulerIcon, gaugeIcon, stageIcon, sentryIcon, rulerPreview, gaugePreview, stagePreview, sentryPreview]) {
    assert.ok(svg.startsWith("<svg"), "SVG must start with <svg");
    assert.ok(svg.endsWith("</svg>"), "SVG must end with </svg>");
    assert.match(svg, /viewBox="/);
    assert.match(svg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    const withoutXmlns = svg.replaceAll('xmlns="http://www.w3.org/2000/svg"', "");
    assert.equal(/https?:\/\//i.test(withoutXmlns), false, "SVG must not reference external URLs");
  }

  assert.notEqual(rulerIcon, gaugeIcon);
  assert.notEqual(rulerIcon, stageIcon);
  assert.notEqual(rulerIcon, sentryIcon);
  assert.notEqual(gaugeIcon, stageIcon);
  assert.notEqual(gaugeIcon, sentryIcon);
  assert.notEqual(stageIcon, sentryIcon);
  assert.notEqual(rulerPreview, gaugePreview);
  assert.notEqual(rulerPreview, stagePreview);
  assert.notEqual(rulerPreview, sentryPreview);
  assert.notEqual(gaugePreview, stagePreview);
  assert.notEqual(gaugePreview, sentryPreview);
  assert.notEqual(stagePreview, sentryPreview);
  assert.match(gaugeIcon, /speedometer/i);
  assert.match(gaugeIcon, /240/);
  assert.equal((gaugeIcon.match(/<path /g) ?? []).length, 4);
  assert.match(gaugePreview, /DNS/i);
  assert.match(gaugePreview, /HTTP/i);
  assert.match(gaugePreview, /\/ 100/);
  assert.match(gaugePreview, /Excellent/i);
  assert.match(rulerPreview, /3D cuboid/i);
  assert.match(rulerPreview, /cm/);
  assert.match(stageIcon, /viewfinder/i);
  for (const token of ["Eyes", "Hair", "Ears", "Body", "Freeze Frame", "Privacy Cover"]) {
    assert.ok(stagePreview.includes(token), `Stage preview missing: ${token}`);
  }
  assert.match(sentryIcon, /camera aperture shield/i);
  for (const token of ["Armed", "Motion", "Bluetooth", "Event Library"]) {
    assert.ok(sentryPreview.includes(token), `Sentry preview missing: ${token}`);
  }

  assert.throws(() => renderAppIconSvg("missing"), RangeError);
  assert.throws(() => renderAppPreviewSvg("missing"), RangeError);
  assert.throws(() => renderAppIconSvg(null), RangeError);
  assert.throws(() => renderAppPreviewSvg(undefined), RangeError);
});
