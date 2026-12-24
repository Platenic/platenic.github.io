// GENERATED FROM SPEC: openspec/specs/portfolio-catalog/spec.md — DO NOT EDIT MANUALLY

function normalizeKnownSlug(slug) {
  if (typeof slug !== "string") {
    throw new RangeError(`Unsupported app slug: ${String(slug)}`);
  }
  const normalized = slug.trim().toLowerCase();
  if (normalized !== "ruler" && normalized !== "gauge") {
    throw new RangeError(`Unsupported app slug: ${slug}`);
  }
  return normalized;
}

export function renderBrandMarkSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="Platenic mark">',
    '  <defs>',
    '    <linearGradient id="pl-mark-bg" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#0d1e38"/>',
    '      <stop offset="100%" stop-color="#050b14"/>',
    '    </linearGradient>',
    '    <linearGradient id="pl-mark-accent" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#4de2fb"/>',
    '      <stop offset="100%" stop-color="#00a8cc"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <rect x="1" y="1" width="30" height="30" rx="8" fill="url(#pl-mark-bg)" stroke="#00ccf0" stroke-opacity="0.35" stroke-width="1.25"/>',
    '  <path d="M9.5 23.5V9.5h7.2c3.2 0 5.3 1.9 5.3 4.8s-2.1 4.8-5.3 4.8h-4.1" fill="none" stroke="url(#pl-mark-accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    '  <circle cx="21.5" cy="22.5" r="2.1" fill="#00ccf0"/>',
    '</svg>',
  ].join("\n");
}

export function renderFaviconSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    '  <defs>',
    '    <linearGradient id="pl-fav-bg" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#102544"/>',
    '      <stop offset="100%" stop-color="#060c18"/>',
    '    </linearGradient>',
    '  </defs>',
    '  <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#pl-fav-bg)" stroke="#00ccf0" stroke-opacity="0.4" stroke-width="2.5"/>',
    '  <path d="M19 47V19h14.5c6.5 0 10.5 3.8 10.5 9.5S40 38 33.5 38H25" fill="none" stroke="#00ccf0" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',
    '  <circle cx="43" cy="45" r="4.2" fill="#00ccf0"/>',
    '</svg>',
  ].join("\n");
}

function renderRulerIconSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Ruler app icon">',
    '  <defs>',
    '    <radialGradient id="ruler-icon-bg" cx="50%" cy="40%" r="68%">',
    '      <stop offset="0%" stop-color="#0f2544"/>',
    '      <stop offset="100%" stop-color="#050b16"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="2" y="2" width="116" height="116" rx="26" fill="url(#ruler-icon-bg)" stroke="#00ccf0" stroke-opacity="0.28" stroke-width="1.5"/>',
    '  <g transform="rotate(33 60 60)">',
    '    <rect x="19" y="42" width="82" height="36" rx="8" fill="#0a2033" fill-opacity="0.65" stroke="#00ccf0" stroke-width="3.2"/>',
    '    <line x1="30" y1="42" x2="30" y2="54" stroke="#00ccf0" stroke-width="2.4" stroke-linecap="round"/>',
    '    <line x1="38" y1="42" x2="38" y2="50" stroke="#7de8f9" stroke-width="2" stroke-linecap="round"/>',
    '    <line x1="46" y1="42" x2="46" y2="55" stroke="#00ccf0" stroke-width="2.4" stroke-linecap="round"/>',
    '    <line x1="54" y1="42" x2="54" y2="50" stroke="#7de8f9" stroke-width="2" stroke-linecap="round"/>',
    '    <line x1="62" y1="42" x2="62" y2="56" stroke="#00ccf0" stroke-width="2.4" stroke-linecap="round"/>',
    '    <line x1="70" y1="42" x2="70" y2="50" stroke="#7de8f9" stroke-width="2" stroke-linecap="round"/>',
    '    <line x1="78" y1="42" x2="78" y2="54" stroke="#00ccf0" stroke-width="2.4" stroke-linecap="round"/>',
    '    <line x1="86" y1="42" x2="86" y2="50" stroke="#7de8f9" stroke-width="2" stroke-linecap="round"/>',
    '    <line x1="94" y1="42" x2="94" y2="53" stroke="#00ccf0" stroke-width="2.4" stroke-linecap="round"/>',
    '  </g>',
    '</svg>',
  ].join("\n");
}

function renderGaugeIconSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Gauge speedometer dial icon">',
    '  <defs>',
    '    <radialGradient id="gauge-icon-bg" cx="50%" cy="40%" r="68%">',
    '      <stop offset="0%" stop-color="#0f2642"/>',
    '      <stop offset="100%" stop-color="#050b16"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="2" y="2" width="116" height="116" rx="26" fill="url(#gauge-icon-bg)" stroke="#00ccf0" stroke-opacity="0.28" stroke-width="1.5"/>',
    '  <!-- 240-degree 4-segment speedometer dial -->',
    '  <g fill="none" stroke-width="7.5" stroke-linecap="round">',
    '    <path d="M 27.1 79 A 38 38 0 0 1 25.1 44.7" stroke="#00ccf0" stroke-opacity="0.95"/>',
    '    <path d="M 30.8 35.6 A 38 38 0 0 1 56.5 22.2" stroke="#00ccf0" stroke-opacity="0.95"/>',
    '    <path d="M 65.5 22.4 A 38 38 0 0 1 90.4 37.3" stroke="#30d158" stroke-opacity="0.95"/>',
    '    <path d="M 95.3 46.2 A 38 38 0 0 1 92.9 79" stroke="#ffffff" stroke-opacity="0.24"/>',
    '  </g>',
    '  <line x1="60" y1="64" x2="84.5" y2="43.5" stroke="#00ccf0" stroke-width="4.2" stroke-linecap="round"/>',
    '  <circle cx="60" cy="64" r="6" fill="#0d1d35" stroke="#00ccf0" stroke-width="3"/>',
    '  <circle cx="60" cy="64" r="2.2" fill="#e6f9fd"/>',
    '</svg>',
  ].join("\n");
}

export function renderAppIconSvg(slug) {
  const key = normalizeKnownSlug(slug);
  return key === "ruler" ? renderRulerIconSvg() : renderGaugeIconSvg();
}

function renderRulerPreviewSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" aria-label="Ruler 3D cuboid measurement preview">',
    '  <defs>',
    '    <linearGradient id="rp-bg" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#0b172a"/>',
    '      <stop offset="100%" stop-color="#050a13"/>',
    '    </linearGradient>',
    '    <radialGradient id="rp-glow" cx="50%" cy="48%" r="48%">',
    '      <stop offset="0%" stop-color="#00ccf0" stop-opacity="0.18"/>',
    '      <stop offset="100%" stop-color="#00ccf0" stop-opacity="0"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="0" y="0" width="640" height="380" rx="22" fill="url(#rp-bg)"/>',
    '  <rect x="0" y="0" width="640" height="380" rx="22" fill="url(#rp-glow)"/>',
    '  <!-- Subtle spatial grid -->',
    '  <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">',
    '    <line x1="80" y1="310" x2="560" y2="310"/>',
    '    <line x1="120" y1="270" x2="520" y2="270"/>',
    '    <line x1="160" y1="230" x2="480" y2="230"/>',
    '    <line x1="200" y1="340" x2="260" y2="180"/>',
    '    <line x1="320" y1="340" x2="320" y2="180"/>',
    '    <line x1="440" y1="340" x2="380" y2="180"/>',
    '  </g>',
    '  <!-- Top summary pill -->',
    '  <g transform="translate(178 24)">',
    '    <rect width="284" height="38" rx="19" fill="#07111f" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.18"/>',
    '    <text x="142" y="24" text-anchor="middle" fill="#eaf4ff" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="13.5" font-weight="600">24.5 cm × 18.2 cm × 12.0 cm</text>',
    '  </g>',
    '  <!-- 3D cuboid wireframe and translucent faces -->',
    '  <polygon points="210,148 345,108 430,152 295,192" fill="#00ccf0" fill-opacity="0.13" stroke="#00ccf0" stroke-width="1.8"/>',
    '  <polygon points="210,148 295,192 295,286 210,242" fill="#30d158" fill-opacity="0.10" stroke="#30d158" stroke-width="1.8"/>',
    '  <polygon points="295,192 430,152 430,246 295,286" fill="#00ccf0" fill-opacity="0.08" stroke="#00ccf0" stroke-width="1.8"/>',
    '  <!-- Back dashed edges -->',
    '  <g stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="4 4">',
    '    <line x1="345" y1="108" x2="345" y2="202"/>',
    '    <line x1="210" y1="242" x2="345" y2="202"/>',
    '    <line x1="430" y1="246" x2="345" y2="202"/>',
    '  </g>',
    '  <!-- Width ruler with standoff handles -->',
    '  <line x1="295" y1="302" x2="430" y2="262" stroke="#00ccf0" stroke-width="2.6" stroke-linecap="round"/>',
    '  <circle cx="315" cy="296" r="5.5" fill="#050b16" stroke="#00ccf0" stroke-width="2.4"/>',
    '  <circle cx="410" cy="268" r="5.5" fill="#050b16" stroke="#00ccf0" stroke-width="2.4"/>',
    '  <rect x="330" y="294" width="106" height="24" rx="10" fill="#07111f" fill-opacity="0.92" stroke="#00ccf0" stroke-opacity="0.55"/>',
    '  <text x="383" y="310" text-anchor="middle" fill="#7be8fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">24.5 cm ± 0.2</text>',
    '  <!-- Height ruler -->',
    '  <line x1="188" y1="148" x2="188" y2="242" stroke="#30d158" stroke-width="2.6" stroke-linecap="round"/>',
    '  <circle cx="188" cy="164" r="5.5" fill="#050b16" stroke="#30d158" stroke-width="2.4"/>',
    '  <circle cx="188" cy="226" r="5.5" fill="#050b16" stroke="#30d158" stroke-width="2.4"/>',
    '  <rect x="64" y="182" width="110" height="24" rx="10" fill="#07111f" fill-opacity="0.92" stroke="#30d158" stroke-opacity="0.55"/>',
    '  <text x="119" y="198" text-anchor="middle" fill="#7ef09a" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">18.2 cm ± 0.1</text>',
    '  <!-- Depth ruler -->',
    '  <line x1="448" y1="144" x2="363" y2="100" stroke="#ff9f0a" stroke-width="2.6" stroke-linecap="round"/>',
    '  <circle cx="432" cy="136" r="5" fill="#050b16" stroke="#ff9f0a" stroke-width="2.2"/>',
    '  <circle cx="379" cy="108" r="5" fill="#050b16" stroke="#ff9f0a" stroke-width="2.2"/>',
    '  <rect x="454" y="114" width="110" height="24" rx="10" fill="#07111f" fill-opacity="0.92" stroke="#ff9f0a" stroke-opacity="0.55"/>',
    '  <text x="509" y="130" text-anchor="middle" fill="#ffc970" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">12.0 cm ± 0.2</text>',
    '  <!-- Bottom axis focus bar -->',
    '  <g transform="translate(180 332)">',
    '    <rect width="280" height="32" rx="12" fill="#07111f" fill-opacity="0.86" stroke="#ffffff" stroke-opacity="0.16"/>',
    '    <rect x="4" y="4" width="66" height="24" rx="9" fill="#00ccf0" fill-opacity="0.22" stroke="#00ccf0" stroke-opacity="0.5"/>',
    '    <text x="37" y="20" text-anchor="middle" fill="#00ccf0" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">All</text>',
    '    <text x="106" y="20" text-anchor="middle" fill="#b4c4d8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Width</text>',
    '    <text x="174" y="20" text-anchor="middle" fill="#b4c4d8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Height</text>',
    '    <text x="242" y="20" text-anchor="middle" fill="#b4c4d8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Depth</text>',
    '  </g>',
    '</svg>',
  ].join("\n");
}

function renderGaugePreviewSvg() {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" aria-label="Gauge macOS menu bar popover preview">',
    '  <defs>',
    '    <linearGradient id="gp-bg" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="#0b172a"/>',
    '      <stop offset="100%" stop-color="#050a13"/>',
    '    </linearGradient>',
    '    <radialGradient id="gp-glow" cx="50%" cy="22%" r="55%">',
    '      <stop offset="0%" stop-color="#00ccf0" stop-opacity="0.18"/>',
    '      <stop offset="100%" stop-color="#00ccf0" stop-opacity="0"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="0" y="0" width="640" height="380" rx="22" fill="url(#gp-bg)"/>',
    '  <rect x="0" y="0" width="640" height="380" rx="22" fill="url(#gp-glow)"/>',
    '  <!-- macOS menu bar strip -->',
    '  <rect x="0" y="0" width="640" height="38" fill="#07111f" fill-opacity="0.92"/>',
    '  <line x1="0" y1="38" x2="640" y2="38" stroke="#ffffff" stroke-opacity="0.12"/>',
    '  <circle cx="24" cy="19" r="5" fill="#ffffff" fill-opacity="0.22"/>',
    '  <rect x="40" y="15" width="44" height="8" rx="4" fill="#ffffff" fill-opacity="0.16"/>',
    '  <rect x="96" y="15" width="38" height="8" rx="4" fill="#ffffff" fill-opacity="0.12"/>',
    '  <!-- Active Gauge menu bar icon highlight -->',
    '  <rect x="458" y="6" width="36" height="26" rx="7" fill="#00ccf0" fill-opacity="0.22" stroke="#00ccf0" stroke-opacity="0.55"/>',
    '  <path d="M 469 24 A 9 9 0 0 1 483 24" fill="none" stroke="#00ccf0" stroke-width="2.2" stroke-linecap="round"/>',
    '  <line x1="476" y1="22" x2="481" y2="15" stroke="#00ccf0" stroke-width="1.8" stroke-linecap="round"/>',
    '  <rect x="506" y="15" width="54" height="8" rx="4" fill="#ffffff" fill-opacity="0.20"/>',
    '  <rect x="572" y="15" width="44" height="8" rx="4" fill="#ffffff" fill-opacity="0.18"/>',
    '  <!-- Popover window -->',
    '  <g transform="translate(152 54)">',
    '    <rect width="336" height="302" rx="20" fill="#0b1728" fill-opacity="0.94" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.2"/>',
    '    <!-- Header score card -->',
    '    <rect x="16" y="16" width="304" height="80" rx="14" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.10"/>',
    '    <text x="32" y="42" fill="#9fb2c8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Connection Quality</text>',
    '    <text x="32" y="76" fill="#f0f7ff" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="30" font-weight="700">94</text>',
    '    <text x="74" y="74" fill="#8ca3bd" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="13" font-weight="600">/ 100</text>',
    '    <rect x="218" y="32" width="84" height="24" rx="10" fill="#30d158" fill-opacity="0.18" stroke="#30d158" stroke-opacity="0.5"/>',
    '    <text x="260" y="48" text-anchor="middle" fill="#63e284" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">Excellent</text>',
    '    <text x="302" y="76" text-anchor="end" fill="#9fb2c8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">18 ms · 6/6 up</text>',
    '    <!-- DNS Resolvers section -->',
    '    <text x="20" y="122" fill="#c6d7eb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">DNS Resolvers (UDP 53)</text>',
    '    <text x="316" y="122" text-anchor="end" fill="#00ccf0" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">96 / 100</text>',
    '    <rect x="16" y="132" width="304" height="46" rx="12" fill="#ffffff" fill-opacity="0.03" stroke="#ffffff" stroke-opacity="0.09"/>',
    '    <circle cx="32" cy="148" r="3.5" fill="#30d158"/>',
    '    <text x="44" y="152" fill="#e5f0fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Primary DNS</text>',
    '    <text x="304" y="152" text-anchor="end" fill="#7be8fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">14 ms</text>',
    '    <circle cx="32" cy="166" r="3.5" fill="#30d158"/>',
    '    <text x="44" y="170" fill="#e5f0fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Secondary DNS</text>',
    '    <text x="304" y="170" text-anchor="end" fill="#7be8fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">19 ms</text>',
    '    <!-- HTTP Health Checks section -->',
    '    <text x="20" y="200" fill="#c6d7eb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">HTTP Health Checks (HEAD)</text>',
    '    <text x="316" y="200" text-anchor="end" fill="#30d158" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700">92 / 100</text>',
    '    <rect x="16" y="210" width="304" height="44" rx="12" fill="#ffffff" fill-opacity="0.03" stroke="#ffffff" stroke-opacity="0.09"/>',
    '    <circle cx="32" cy="226" r="3.5" fill="#30d158"/>',
    '    <text x="44" y="230" fill="#e5f0fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Endpoint A</text>',
    '    <text x="304" y="230" text-anchor="end" fill="#63e284" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">21 ms</text>',
    '    <circle cx="32" cy="244" r="3.5" fill="#ff9f0a"/>',
    '    <text x="44" y="248" fill="#e5f0fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">Endpoint B</text>',
    '    <text x="304" y="248" text-anchor="end" fill="#ffc970" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="600">48 ms</text>',
    '    <!-- Controls footer -->',
    '    <rect x="16" y="264" width="90" height="26" rx="8" fill="#00ccf0" fill-opacity="0.18" stroke="#00ccf0" stroke-opacity="0.45"/>',
    '    <text x="61" y="281" text-anchor="middle" fill="#7be8fb" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" font-weight="600">Refresh</text>',
    '    <rect x="114" y="264" width="84" height="26" rx="8" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.14"/>',
    '    <text x="156" y="281" text-anchor="middle" fill="#dce8f5" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" font-weight="600">Pause</text>',
    '    <text x="274" y="281" text-anchor="middle" fill="#9fb2c8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" font-weight="600">About</text>',
    '    <text x="310" y="281" text-anchor="middle" fill="#9fb2c8" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" font-weight="600">Quit</text>',
    '  </g>',
    '</svg>',
  ].join("\n");
}

export function renderAppPreviewSvg(slug) {
  const key = normalizeKnownSlug(slug);
  return key === "ruler" ? renderRulerPreviewSvg() : renderGaugePreviewSvg();
}
