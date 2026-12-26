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
  assert.equal(typeof SITE_CONFIG.legalEntity, "string");
  assert.ok(SITE_CONFIG.legalEntity.length > 0);
  assert.equal(SITE_CONFIG.defaultOrigin, "https://platenic.com");
  assert.equal(SITE_CONFIG.plannedCustomDomain, "platenic.com");
  assert.equal(SITE_CONFIG.effectiveDate, "2026-12-26");
  assert.equal(SITE_CONFIG.supportEmail, "support@platenic.com");
  assert.equal(SITE_CONFIG.privacyEmail, "privacy@platenic.com");
  assert.equal(SITE_CONFIG.githubUrl, "https://github.com/Platenic");
  assert.equal(SITE_CONFIG.appleEulaUrl, "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/");
  assert.equal(SITE_CONFIG.appleRefundUrl, "https://reportaproblem.apple.com");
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
    ["ruler", "gauge", "stage", "guard"]
  );

  const ruler = getAppBySlug("  RULER ");
  assert.ok(ruler);
  assert.equal(ruler.name, "Platenic Ruler");
  assert.equal(ruler.platform, "ios");
  assert.equal(ruler.platformLabel, "iOS 26+");
  assert.deepEqual(ruler.routes, {
    detail: "/ruler/",
    manual: "/ruler/manual/",
    privacy: "/ruler/privacy/",
    support: "/ruler/support/",
  });

  const gauge = getAppBySlug("gauge");
  assert.ok(gauge);
  assert.equal(gauge.name, "Platenic Gauge");
  assert.equal(gauge.platform, "macos");
  assert.equal(gauge.platformLabel, "macOS 26+");
  for (const provider of ["Cloudflare", "Google", "Quad9", "Cisco OpenDNS", "Apple", "AWS", "cookies disabled"]) {
    assert.ok(gauge.privacySummary.includes(provider), `Gauge privacySummary missing ${provider}`);
  }
  assert.deepEqual(gauge.routes, {
    detail: "/gauge/",
    manual: "/gauge/manual/",
    privacy: "/gauge/privacy/",
    support: "/gauge/support/",
  });

  const stage = getAppBySlug("stage");
  assert.ok(stage);
  assert.equal(stage.name, "Platenic Stage");
  assert.equal(stage.platform, "macos");
  assert.equal(stage.platformLabel, "macOS 26+");
  assert.equal(stage.category, "Video");
  const stageAllText = JSON.stringify(stage);
  assert.equal(stageAllText.includes("Enable Virtual Camera"), false);
  assert.ok(stageAllText.includes("Open Extension Settings"));
  assert.deepEqual(stage.routes, {
    detail: "/stage/",
    manual: "/stage/manual/",
    privacy: "/stage/privacy/",
    support: "/stage/support/",
  });

  const guard = getAppBySlug("guard");
  assert.ok(guard);
  assert.equal(guard.name, "Platenic Guard");
  assert.equal(guard.platform, "ios");
  assert.equal(guard.platformLabel, "iOS 26+");
  assert.equal(guard.category, "Utilities");
  assert.match(guard.privacySummary, /iCloud Backup/i);
  assert.match(guard.privacySummary, /never accesses Apple Photos/i);
  assert.deepEqual(guard.routes, {
    detail: "/guard/",
    manual: "/guard/manual/",
    privacy: "/guard/privacy/",
    support: "/guard/support/",
  });
  const audioSetting = guard.manual.settings.find((s) => s.name === "Audio Recording");
  assert.ok(audioSetting);
  assert.equal(audioSetting.defaultValue, "Off");
  const guardAllText = JSON.stringify(guard);
  assert.ok(guardAllText.includes("Low-Power Dim"));
  assert.equal(guardAllText.includes("Stealth Dim"), false);
  assert.equal(/inconspicuous/i.test(guardAllText), false);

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
    ["ruler", "guard"]
  );
  assert.deepEqual(
    filterAppsByPlatform("MACOS").map((a) => a.slug),
    ["gauge", "stage"]
  );
  assert.deepEqual(filterAppsByPlatform("linux"), []);
  assert.deepEqual(filterAppsByPlatform(null), []);
});

test("[CAT-002] Ruler copy avoids internal jargon and all apps cover required terms", () => {
  const rulerText = JSON.stringify(getAppBySlug("ruler"));
  assert.match(rulerText, /3D cuboid/i);
  assert.match(rulerText, /Standard AR Mode/i);
  assert.match(rulerText, /LiDAR/i);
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
  assert.match(gaugeText, /UDP\/53 blocked/);
  assert.match(gaugeText, /sparkline/i);
  assert.match(gaugeText, /Poll Interval/);
  assert.match(gaugeText, /10s/);
  assert.match(gaugeText, /30s/);
  assert.match(gaugeText, /60s/);
  assert.match(gaugeText, /Launch at Login/);
  assert.match(gaugeText, /HTTPS HEAD/i);
  assert.match(gaugeText, /popover/i);
  assert.match(gaugeText, /Pause/);
  assert.match(gaugeText, /Resume/);
  assert.match(gaugeText, /Refresh/);

  const stageText = JSON.stringify(getAppBySlug("stage"));
  for (const term of ["Platenic Stage Camera", "Eyes", "Hair", "Ears", "Body", "Freeze Frame", "Privacy Cover", "indicator LED", "Open Extension Settings"]) {
    assert.equal(stageText.includes(term), true, `Missing Stage term: ${term}`);
  }
  assert.match(stageText, /virtual audio is not included/i);

  const guardText = JSON.stringify(getAppBySlug("guard"));
  for (const term of ["motion detection", "Bluetooth Low Energy", "BLE", "Remote Mode", "Event Library", "Apple Photos", "Low-Power Dim", "encrypted", "iCloud Backup", "2 GB", "250 MB"]) {
    assert.equal(guardText.includes(term), true, `Missing Guard term: ${term}`);
  }
  assert.match(guardText, /motion-extended/i);
  assert.match(guardText, /fixed/i);
});

test("[CAT-003] Bespoke SVG graphics are valid, self-contained, distinct, and reject unknown slugs", () => {
  const brand = renderBrandMarkSvg().trim();
  const favicon = renderFaviconSvg().trim();
  const rulerIcon = renderAppIconSvg("ruler").trim();
  const gaugeIcon = renderAppIconSvg("gauge").trim();
  const stageIcon = renderAppIconSvg("stage").trim();
  const guardIcon = renderAppIconSvg("guard").trim();
  const rulerPreview = renderAppPreviewSvg("ruler").trim();
  const gaugePreview = renderAppPreviewSvg("gauge").trim();
  const stagePreview = renderAppPreviewSvg("stage").trim();
  const guardPreview = renderAppPreviewSvg("guard").trim();

  for (const svg of [brand, favicon, rulerIcon, gaugeIcon, stageIcon, guardIcon, rulerPreview, gaugePreview, stagePreview, guardPreview]) {
    assert.ok(svg.startsWith("<svg"), "SVG must start with <svg");
    assert.ok(svg.endsWith("</svg>"), "SVG must end with </svg>");
    assert.match(svg, /viewBox="/);
    assert.match(svg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    const withoutXmlns = svg.replaceAll('xmlns="http://www.w3.org/2000/svg"', "");
    assert.equal(/https?:\/\//i.test(withoutXmlns), false, "SVG must not reference external URLs");
  }

  assert.notEqual(rulerIcon, gaugeIcon);
  assert.notEqual(rulerIcon, stageIcon);
  assert.notEqual(rulerIcon, guardIcon);
  assert.notEqual(gaugeIcon, stageIcon);
  assert.notEqual(gaugeIcon, guardIcon);
  assert.notEqual(stageIcon, guardIcon);
  assert.notEqual(rulerPreview, gaugePreview);
  assert.notEqual(rulerPreview, stagePreview);
  assert.notEqual(rulerPreview, guardPreview);
  assert.notEqual(gaugePreview, stagePreview);
  assert.notEqual(gaugePreview, guardPreview);
  assert.notEqual(stagePreview, guardPreview);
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
  assert.match(guardIcon, /camera aperture shield/i);
  for (const token of ["Armed", "Motion", "Bluetooth", "Event Library"]) {
    assert.ok(guardPreview.includes(token), `Guard preview missing: ${token}`);
  }

  assert.throws(() => renderAppIconSvg("missing"), RangeError);
  assert.throws(() => renderAppPreviewSvg("missing"), RangeError);
  assert.throws(() => renderAppIconSvg(null), RangeError);
  assert.throws(() => renderAppPreviewSvg(undefined), RangeError);
});
