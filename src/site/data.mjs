// GENERATED FROM SPEC: openspec/specs/portfolio-catalog/spec.md — DO NOT EDIT MANUALLY

function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) {
      deepFreeze(value[key]);
    }
  }
  return value;
}

export const SITE_CONFIG = deepFreeze({
  brandName: "Platenic",
  tagline: "Precision Apple apps built for clarity and privacy.",
  description:
    "Platenic builds focused, native iOS and macOS utilities with on-device processing and zero tracking.",
  defaultOrigin: "https://platenic.github.io",
  plannedCustomDomain: "platenic.com",
  supportEmail: "support@platenic.com",
  privacyEmail: "privacy@platenic.com",
  githubUrl: "https://github.com/Platenic",
  navLinks: [
    { id: "apps", label: "Apps", href: "/" },
    { id: "privacy", label: "Privacy", href: "/privacy/" },
    { id: "support", label: "Support", href: "/support/" },
  ],
});

export const APPS = deepFreeze([
  {
    slug: "ruler",
    name: "Ruler",
    tagline: "3D object measurement on iPhone Pro and iPad Pro.",
    summary:
      "Tap an object to inspect its width, height, and depth as a live 3D cuboid with interactive two-sided rulers, standoff handles, and uncertainty readouts.",
    platform: "ios",
    platformLabel: "iOS 26+",
    category: "Utilities",
    deviceRequirement:
      "Requires an iPhone Pro or iPad Pro equipped with a LiDAR Scanner running iOS 26 or later.",
    privacySummary:
      "All camera frames, depth maps, and measurements are processed entirely on-device. Ruler does not track you or collect personal data.",
    status: "In Development",
    routes: {
      detail: "/ruler/",
      privacy: "/ruler/privacy/",
      support: "/ruler/support/",
    },
    features: [
      {
        title: "3D Cuboid Measurement",
        description:
          "Tap any object in view to wrap it in a live 3D cuboid showing width, height, and depth in real time as you move around it.",
      },
      {
        title: "Two-Sided Draggable Rulers",
        description:
          "Fine-tune edges with two-sided rulers and smart standoff handles that stay readable and easy to drag even on compact edges.",
      },
      {
        title: "Metric & Imperial with Uncertainty",
        description:
          "Switch instantly between metric (mm, cm, m) and imperial (in, ft) units, complete with ± uncertainty readouts on every axis.",
      },
      {
        title: "Axis Focus & Clean Labels",
        description:
          "Isolate Width, Height, or Depth with a single tap while automatic label de-overlapping keeps every measurement clear.",
      },
      {
        title: "Tap-to-Copy Summary",
        description:
          "Copy formatted W × H × D dimensions directly to your clipboard from the summary pill with instant confirmation feedback.",
      },
      {
        title: "Refine & Reset Anytime",
        description:
          "Cycle alternate object selections, snap handles back to the original bounds, or reset the measurement box in one tap.",
      },
    ],
    privacyHighlights: [
      "All camera frames, depth maps, and measurements remain strictly on your device.",
      "Zero analytics SDKs, advertising identifiers, or third-party trackers.",
      "No account creation, cloud uploads, or personal data collection of any kind.",
      "Copied dimension summaries stay on your local clipboard only when you tap to copy.",
    ],
    faqs: [
      {
        question: "Which devices support Ruler?",
        answer:
          "Ruler requires an iPhone Pro or iPad Pro equipped with a LiDAR Scanner running iOS 26 or later.",
      },
      {
        question: "Why does Ruler ask for camera permission?",
        answer:
          "Camera access is used solely on-device to frame objects and display live 3D measurements. Frames are never saved or uploaded.",
      },
      {
        question: "Can I switch between metric and imperial units?",
        answer:
          "Yes. Use the unit toggle at the top of the screen to switch between metric and imperial units; your preference is saved on-device.",
      },
      {
        question: "How do I adjust a measured edge?",
        answer:
          "Drag any handle along a ruler to contract or expand the 3D box, or focus on Width, Height, or Depth to adjust one axis at a time. Tap Reset Box to return to the original bounds.",
      },
    ],
  },
  {
    slug: "gauge",
    name: "Gauge",
    tagline: "Live connection quality in your Mac menu bar.",
    summary:
      "A lightweight Apple silicon menu bar utility that scores real-time DNS and HTTPS responsiveness on a 0–100 scale with a crisp speedometer dial.",
    platform: "macos",
    platformLabel: "macOS 26+",
    category: "Utilities",
    deviceRequirement:
      "Gauge requires a Mac with Apple silicon running macOS 26 or later.",
    privacySummary:
      "All data is processed on-device. Gauge does not track you or collect personal data.",
    status: "In Development",
    routes: {
      detail: "/gauge/",
      privacy: "/gauge/privacy/",
      support: "/gauge/support/",
    },
    features: [
      {
        title: "Menu Bar Speedometer Dial",
        description:
          "Glance at a crisp 4-segment template gauge icon reflecting 5 live quality tiers: Offline, Poor, Fair, Good, and Excellent.",
      },
      {
        title: "Weighted 0–100 Quality Scoring",
        description:
          "Combines concurrent DNS (UDP port 53) probes and HTTPS HEAD health checks into one clear weighted responsiveness score.",
      },
      {
        title: "Per-Endpoint Latency Popover",
        description:
          "Open the menu bar popover to inspect group scores, weighted latency, reachable ratio, and individual DNS and HTTP endpoint details.",
      },
      {
        title: "Pause, Resume & Refresh Controls",
        description:
          "Pause background polling whenever you need, trigger an on-demand Refresh while paused, or open About and Quit directly from the popover.",
      },
      {
        title: "Native macOS Craft",
        description:
          "Built with App Sandbox, Hardened Runtime, template menu bar rendering, and Dynamic Type typography that adapts to light and dark appearances.",
      },
      {
        title: "Private by Architecture",
        description:
          "Performs only lightweight diagnostic probes without inspecting browsing history, transmitting telemetry, or logging personal information.",
      },
    ],
    privacyHighlights: [
      "All connection scoring and latency summaries are computed locally on your Mac.",
      "Zero analytics SDKs, telemetry uploads, advertising IDs, or third-party trackers.",
      "No user accounts, browsing inspection, or personal data collection.",
      "Diagnostic probes check only public DNS (UDP 53) and HTTPS HEAD endpoint reachability.",
    ],
    faqs: [
      {
        question: "Which Macs are supported by Gauge?",
        answer:
          "Gauge requires a Mac with Apple silicon running macOS 26 or later.",
      },
      {
        question: "What do the five quality tiers mean?",
        answer:
          "Gauge displays Offline, Poor, Fair, Good, and Excellent on the menu bar speedometer dial based on a weighted 0–100 score from DNS (UDP 53) and HTTPS HEAD probes.",
      },
      {
        question: "Can I pause monitoring temporarily?",
        answer:
          "Yes. Open the menu bar popover and click Pause to halt automatic polling. You can still click Refresh for an instant one-time check without unpausing, then click Resume when ready.",
      },
      {
        question: "Does Gauge monitor my browsing activity or upload logs?",
        answer:
          "No. Gauge measures only responsiveness to public DNS resolvers and HTTPS health check endpoints, computes everything on-device, and collects no personal data.",
      },
    ],
  },
]);

export function getAppBySlug(slug) {
  if (typeof slug !== "string") {
    return null;
  }
  const normalized = slug.trim().toLowerCase();
  if (!normalized) {
    return null;
  }
  return APPS.find((app) => app.slug === normalized) ?? null;
}

export function filterAppsByPlatform(platform) {
  if (typeof platform !== "string") {
    return [];
  }
  const normalized = platform.trim().toLowerCase();
  if (normalized === "all") {
    return [...APPS];
  }
  if (normalized === "ios" || normalized === "macos") {
    return APPS.filter((app) => app.platform === normalized);
  }
  return [];
}
