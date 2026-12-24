// GENERATED FROM SPEC: openspec/specs/static-site-generator/spec.md — DO NOT EDIT MANUALLY
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderClientScript } from "./client.mjs";
import { APPS, SITE_CONFIG } from "./data.mjs";
import { renderFaviconSvg } from "./icons.mjs";
import {
  renderAppPage,
  renderAppPrivacyPage,
  renderAppSupportPage,
  renderCompanyPrivacyPage,
  renderCompanySupportPage,
  renderHomePage,
  renderNotFoundPage,
} from "./render.mjs";
import { renderStylesheet } from "./styles.mjs";

function normalizeOrigin(origin) {
  const raw = typeof origin === "string" && origin.trim() ? origin.trim() : SITE_CONFIG.defaultOrigin;
  return raw.replace(/\/+$/, "");
}

function renderRobotsTxt(origin) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

function renderSitemapXml(origin, routes) {
  const urls = routes
    .map((route) => `  <url>\n    <loc>${origin}${route}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function buildSite({ outDir = "dist", origin = SITE_CONFIG.defaultOrigin } = {}) {
  const cleanOrigin = normalizeOrigin(origin);
  const resolvedOutDir = path.resolve(outDir);

  await rm(resolvedOutDir, { recursive: true, force: true });
  await mkdir(resolvedOutDir, { recursive: true });

  const fileMap = new Map([
    ["index.html", renderHomePage({ origin: cleanOrigin })],
    ["404.html", renderNotFoundPage({ origin: cleanOrigin })],
    ["privacy/index.html", renderCompanyPrivacyPage({ origin: cleanOrigin })],
    ["support/index.html", renderCompanySupportPage({ origin: cleanOrigin })],
    ["assets/styles.css", renderStylesheet()],
    ["assets/site.js", renderClientScript()],
    ["assets/favicon.svg", `${renderFaviconSvg()}\n`],
    [".nojekyll", ""],
  ]);

  const canonicalRoutes = ["/", "/privacy/", "/support/"];

  for (const app of APPS) {
    fileMap.set(`${app.slug}/index.html`, renderAppPage(app.slug, { origin: cleanOrigin }));
    fileMap.set(
      `${app.slug}/privacy/index.html`,
      renderAppPrivacyPage(app.slug, { origin: cleanOrigin })
    );
    fileMap.set(
      `${app.slug}/support/index.html`,
      renderAppSupportPage(app.slug, { origin: cleanOrigin })
    );
    canonicalRoutes.push(app.routes.detail, app.routes.privacy, app.routes.support);
  }

  fileMap.set("robots.txt", renderRobotsTxt(cleanOrigin));
  fileMap.set("sitemap.xml", renderSitemapXml(cleanOrigin, canonicalRoutes));

  const sortedFiles = [...fileMap.keys()].sort();
  for (const relPath of sortedFiles) {
    const absPath = path.join(resolvedOutDir, relPath);
    await mkdir(path.dirname(absPath), { recursive: true });
    await writeFile(absPath, fileMap.get(relPath), "utf8");
  }

  return { outDir: resolvedOutDir, files: sortedFiles };
}

function parseCliArgs(argv) {
  let outDir = "dist";
  let origin = SITE_CONFIG.defaultOrigin;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--out" && i + 1 < argv.length) {
      outDir = argv[i + 1];
      i += 1;
    } else if (arg === "--origin" && i + 1 < argv.length) {
      origin = argv[i + 1];
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      return { help: true, outDir, origin };
    } else {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
  }
  return { help: false, outDir, origin };
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const parsed = parseCliArgs(process.argv.slice(2));
  if (parsed.help) {
    console.log("Usage: node src/site/build.mjs [--out <dir>] [--origin <url>]");
  } else {
    const result = await buildSite({ outDir: parsed.outDir, origin: parsed.origin });
    console.log(`Built ${result.files.length} files into ${result.outDir}`);
  }
}
