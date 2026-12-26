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
    "Focused native iOS and macOS utilities built with on-device processing and zero tracking.",
  defaultOrigin: "https://platenic.com",
  plannedCustomDomain: "platenic.com",
  effectiveDate: "2026-12-26",
  legalEntity: "Platenic [TODO: Legal Entity Suffix]",
  supportEmail: "support@platenic.com",
  privacyEmail: "privacy@platenic.com",
  githubUrl: "https://github.com/Platenic",
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  appleRefundUrl: "https://reportaproblem.apple.com",
  navLinks: [
    { id: "apps", label: "Apps", href: "/" },
    { id: "privacy", label: "Privacy", href: "/privacy/" },
    { id: "support", label: "Support", href: "/support/" },
  ],
});

export const APPS = deepFreeze([
  {
    slug: "ruler",
    name: "Platenic Ruler",
    tagline: "3D object measurement on iPhone Pro and iPad Pro.",
    summary:
      "Tap an object to inspect its width, height, and depth as a live 3D cuboid with interactive two-sided rulers, standoff handles, and uncertainty readouts.",
    platform: "ios",
    platformLabel: "iOS 26+",
    category: "Utilities",
    deviceRequirement:
      "An iPhone Pro or iPad Pro with a LiDAR Scanner is recommended for best accuracy. Standard AR Mode is supported on ARKit-capable devices running iOS 26 or later.",
    privacySummary:
      "All camera frames, depth maps, and measurements are processed entirely on-device. Ruler does not track you or collect personal data.",
    status: "In Development",
    routes: {
      detail: "/ruler/",
      manual: "/ruler/manual/",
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
          "An iPhone Pro or iPad Pro with a LiDAR Scanner is recommended for highest accuracy. Standard AR Mode is supported on ARKit-capable iPhone and iPad models running iOS 26 or later with a wider uncertainty estimate.",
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
    manual: {
      intro:
        "Ruler measures real-world objects as an interactive 3D cuboid on iPhone and iPad (iPhone Pro and iPad Pro with a LiDAR Scanner recommended; Standard AR Mode supported on ARKit-capable devices). Move smoothly around an object, tap to lock dimensions, refine edges with two-sided rulers, and copy formatted results — all strictly on-device.",
      sections: [
        {
          id: "overview",
          title: "1. Scanning & First Measurement",
          summary:
            "Point your device toward an object in good lighting. Ruler highlights detected surfaces and prompts you to tap the object you want to measure.",
          steps: [
            "Open Ruler and grant Camera permission when prompted; frames stay strictly on-device.",
            "Hold your device steady at roughly arm's length so the full object fits inside the viewfinder.",
            "Tap the object once to lock a live 3D cuboid showing width, height, and depth.",
          ],
          media: [
            {
              id: "scanning-view",
              kind: "screenshot",
              alt: "Ruler iOS scanning view in dark mode prompting Tap an object to measure",
              caption: "Live scanning view highlighting a detected object ready to measure.",
              files: {
                webp: "/assets/manual/ruler/scanning-view.webp",
              },
            },
          ],
        },
        {
          id: "cuboid",
          title: "2. Reading the 3D Cuboid & Summary Pill",
          summary:
            "Once locked, Ruler projects six perspective rulers around the object with automatic label de-overlapping and ± uncertainty readouts for every axis.",
          steps: [
            "Inspect Width, Height, and Depth directly on the glowing cuboid edges as you walk around the object.",
            "Read the ± uncertainty value next to each measurement to gauge precision at your current distance.",
            "Tap the W × H × D summary pill at the bottom of the screen to copy formatted dimensions to your clipboard.",
          ],
          media: [
            {
              id: "measured-cuboid",
              kind: "screenshot",
              alt: "Ruler iOS dark-mode view displaying a 3D cuboid with width, height, and depth rulers",
              caption: "Full 3D cuboid with six perspective rulers, ± uncertainty labels, and summary pill.",
              files: {
                webp: "/assets/manual/ruler/measured-cuboid.webp",
              },
            },
          ],
        },
        {
          id: "adjustments",
          title: "3. Axis Focus, Handle Dragging & Unit Toggle",
          summary:
            "Fine-tune any dimension by dragging two-sided standoff handles or isolating a single axis. Outer dotted tracks remind you of the original detected bounds.",
          steps: [
            "Tap Width, Height, or Depth in the axis selector to focus one dimension and dim the other rulers.",
            "Drag either standoff handle inward or outward to refine an edge; handles stay legible even on compact spans.",
            "Toggle Metric or Imperial at the top of the screen at any time, or tap Reset Box to restore original bounds.",
          ],
          media: [
            {
              id: "axis-focus-adjusted",
              kind: "screenshot",
              alt: "Ruler iOS dark-mode view focused on Width with adjusted ruler handles and live readout",
              caption: "Width axis focused with adjusted bounds, dotted outer tracks, and Reset Box control.",
              files: {
                webp: "/assets/manual/ruler/axis-focus-adjusted.webp",
              },
            },
            {
              id: "handle-drag-and-unit-toggle",
              kind: "animation",
              alt: "Animated Ruler walkthrough dragging width handles, toggling units, and copying the dimension summary",
              caption: "Dragging a ruler handle, switching Metric to Imperial, and copying dimensions.",
              files: {
                mp4: "/assets/manual/ruler/handle-drag-and-unit-toggle.mp4",
                webm: "/assets/manual/ruler/handle-drag-and-unit-toggle.webm",
                poster: "/assets/manual/ruler/handle-drag-and-unit-toggle-poster.webp",
              },
            },
          ],
        },
      ],
      settings: [
        {
          name: "Units (Metric / Imperial)",
          options: "Metric (mm, cm, m) · Imperial (in, ft)",
          defaultValue: "Metric",
          description: "Switches all ruler ticks, ± uncertainty labels, and copied summaries instantly. Saved locally on-device.",
        },
        {
          name: "Axis Focus",
          options: "All Axes · Width · Height · Depth",
          defaultValue: "All Axes",
          description: "Highlights a single dimension and dims neighboring edges to make fine handle adjustments easier.",
        },
        {
          name: "Alternate Selection",
          options: "Cycle candidate objects",
          defaultValue: "Primary tap target",
          description: "Steps through neighboring detected regions when an object overlaps a background surface.",
        },
        {
          name: "Reset Box",
          options: "One-tap action",
          defaultValue: "Available when adjusted",
          description: "Snaps adjusted ruler handles back to the originally measured outer cuboid bounds.",
        },
        {
          name: "Tap-to-Copy Summary",
          options: "W × H × D clipboard copy",
          defaultValue: "Enabled",
          description: "Copies the active formatted dimension summary to the local clipboard with confirmation feedback.",
        },
      ],
      tips: [
        "Walk slightly to one side before tapping so depth cues cover two visible faces of the object.",
        "Avoid glossy reflections or direct glare when precision matters — check the ± uncertainty readout on each edge.",
        "Use Axis Focus whenever handles sit close together on thin boxes or small desktop items.",
      ],
    },
  },
  {
    slug: "gauge",
    name: "Platenic Gauge",
    tagline: "Live connection quality in your Mac menu bar.",
    summary:
      "A lightweight Apple silicon menu bar utility that scores real-time DNS and HTTPS responsiveness on a 0–100 scale with a crisp speedometer dial.",
    platform: "macos",
    platformLabel: "macOS 26+",
    category: "Utilities",
    deviceRequirement:
      "Platenic Gauge requires a Mac with Apple silicon running macOS 26 or later.",
    privacySummary:
      "All scoring and display happen on-device with zero tracking or personal data collection. Outbound diagnostic DNS and HTTPS probes (cookies disabled) reach public endpoints operated by Cloudflare, Google, Quad9, Cisco OpenDNS, Apple, and AWS.",
    status: "In Development",
    routes: {
      detail: "/gauge/",
      manual: "/gauge/manual/",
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
        title: "Pause, Resume, Sparkline & Refresh",
        description:
          "Track recent score history with a compact sparkline and last-updated timestamp, choose a 10s, 30s, or 60s poll interval, enable Launch at Login, or pause polling while still running on-demand refreshes.",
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
    manual: {
      intro:
        "Gauge lives quietly in your macOS menu bar and continuously measures DNS (UDP port 53) and HTTPS HEAD responsiveness on a weighted 0–100 scale. Use this guide to read the dial, interpret endpoint breakdowns, and manage polling controls.",
      sections: [
        {
          id: "overview",
          title: "1. Menu Bar Dial & Popover Overview",
          summary:
            "Click the 4-segment speedometer icon in your menu bar to open the live popover. It displays the composite score, quality tier, group summaries, and individual probe latencies.",
          steps: [
            "Look at the menu bar dial icon for an at-a-glance status without opening any window.",
            "Click the dial to reveal overall weighted score (0–100), reachable ratio, and DNS / HTTPS group health.",
            "Scan per-endpoint rows to spot whether latency comes from DNS resolution or outbound HTTPS.",
          ],
          media: [
            {
              id: "popover-excellent",
              kind: "screenshot",
              alt: "Gauge dark-mode menu bar popover showing Excellent score and healthy DNS and HTTP latencies",
              caption: "Excellent connection tier (score in the 90s) with active menu bar dial.",
              files: {
                webp: "/assets/manual/gauge/popover-excellent.webp",
              },
            },
          ],
        },
        {
          id: "scoring",
          title: "2. Understanding Quality Tiers & Latency",
          summary:
            "Gauge combines concurrent DNS (UDP 53) queries and HTTPS HEAD checks into five distinct tiers: Offline, Poor, Fair, Good, and Excellent.",
          steps: [
            "Excellent (90–100) and Good (70–89) indicate crisp responsiveness for video calls and browsing.",
            "Fair (45–69) highlights elevated round-trip times or partial endpoint timeouts with amber warning markers.",
            "Poor (1–44) and Offline (0) indicate heavy packet loss, captive portals, or no active route.",
          ],
          media: [
            {
              id: "popover-fair",
              kind: "screenshot",
              alt: "Gauge dark-mode menu bar popover showing Fair score with warning indicators and timed-out endpoints",
              caption: "Fair tier highlighting elevated latency and endpoint timeouts.",
              files: {
                webp: "/assets/manual/gauge/popover-fair.webp",
              },
            },
          ],
        },
        {
          id: "controls",
          title: "3. Pause, Resume & On-Demand Refresh",
          summary:
            "Use the footer controls inside the popover to suspend background polling when tethering or conserving battery, and trigger one-off checks whenever you want.",
          steps: [
            "Click Pause to stop automatic polling; the dial displays an offline slash indicator.",
            "While paused, click Refresh to run a single diagnostic cycle without resuming background checks.",
            "Click Resume to restore continuous live monitoring, or open About for version info and this manual.",
          ],
          media: [
            {
              id: "popover-offline",
              kind: "screenshot",
              alt: "Gauge dark-mode menu bar popover showing Offline paused state with Resume and Refresh controls",
              caption: "Offline and paused state with offline dial slash and recovery actions.",
              files: {
                webp: "/assets/manual/gauge/popover-offline.webp",
              },
            },
          ],
        },
        {
          id: "dial",
          title: "4. Live Tier Transitions",
          summary:
            "Watch how the menu bar speedometer icon and popover transition smoothly as network conditions shift between Excellent, Fair, Offline (Paused), and recovery.",
          steps: [
            "Filled arc segments map directly to the active quality tier from 1 to 4 segments.",
            "When paused or completely disconnected, the dial switches cleanly to the slashed offline symbol.",
            "Tabular numerals keep every score and millisecond readout steady without layout jitter.",
          ],
          media: [
            {
              id: "tier-transition",
              kind: "animation",
              alt: "Animated loop of Gauge menu bar dial and popover transitioning across connection quality tiers",
              caption: "Live dial transitions across Excellent, Fair, Offline (Paused), and recovery.",
              files: {
                mp4: "/assets/manual/gauge/tier-transition.mp4",
                webm: "/assets/manual/gauge/tier-transition.webm",
                poster: "/assets/manual/gauge/tier-transition-poster.webp",
              },
            },
          ],
        },
      ],
      settings: [
        {
          name: "Poll Interval",
          options: "10s · 30s · 60s",
          defaultValue: "10s",
          description: "Controls how frequently Gauge runs background DNS (UDP 53) and HTTPS HEAD checks.",
        },
        {
          name: "Launch at Login",
          options: "On · Off",
          defaultValue: "Off",
          description: "Automatically starts Gauge in your menu bar when you sign in to your Mac.",
        },
        {
          name: "Monitoring State",
          options: "Active · Paused",
          defaultValue: "Active",
          description: "Pauses or resumes periodic DNS (UDP 53) and HTTPS HEAD diagnostic probes. When UDP/53 is blocked, Gauge scores using HTTPS and displays a UDP/53 blocked badge.",
        },
        {
          name: "Refresh",
          options: "One-time probe action",
          defaultValue: "Available anytime",
          description: "Runs an immediate fresh check across configured DNS and HTTPS endpoints, including while paused.",
        },
        {
          name: "Endpoint Groups",
          options: "DNS (UDP 53) · HTTPS HEAD",
          defaultValue: "Both enabled",
          description: "Separately scores name resolution and HTTP reachability to isolate local DNS issues from uplink latency.",
        },
        {
          name: "About Gauge",
          options: "Modal sheet",
          defaultValue: "Menu bar popover",
          description: "Shows version, privacy summary, diagnostic disclaimer, and quick links to the portfolio, Terms, Support, Privacy Policy, and User Manual.",
        },
        {
          name: "Quit Gauge",
          options: "Menu action",
          defaultValue: "Popover footer",
          description: "Stops all probes cleanly and removes the icon from your menu bar.",
        },
      ],
      tips: [
        "If DNS looks healthy while HTTPS times out, check for a captive portal, VPN rule, or firewall prompt.",
        "Pause monitoring on metered hotspots and tap Refresh only when you want to verify connectivity.",
        "The template menu bar icon adapts automatically to light, dark, and tinted macOS menu bars.",
      ],
    },
  },
  {
    slug: "stage",
    name: "Platenic Stage",
    tagline: "Virtual camera studio with independent overlays for your Mac.",
    summary:
      "Transform your webcam feed with independent virtual overlays for Eyes, Hair, Ears, and Body — all processed on-device and broadcast to FaceTime, Zoom, Teams, Meet, and OBS.",
    platform: "macos",
    platformLabel: "macOS 26+",
    category: "Video",
    deviceRequirement:
      "Platenic Stage requires a Mac with Apple silicon running macOS 26 or later.",
    privacySummary:
      "All camera frames, face tracking, and virtual overlays are processed strictly on-device. Platenic Stage does not track you or collect personal data.",
    status: "In Development",
    routes: {
      detail: "/stage/",
      manual: "/stage/manual/",
      privacy: "/stage/privacy/",
      support: "/stage/support/",
    },
    features: [
      {
        title: "Independent Per-Part Overlays",
        description:
          "Customize Eyes, Hair, Ears, and Body independently with distinct styles, color tints, and intensity sliders — mix and match or reset any part individually.",
      },
      {
        title: "System Virtual Camera",
        description:
          "Exposes Platenic Stage Camera through macOS CoreMediaIO so FaceTime, Zoom, Microsoft Teams, Google Meet, Discord, and OBS can select Stage directly.",
      },
      {
        title: "Studio Window & Menu Bar Controls",
        description:
          "Fine-tune overlays in the live Stage Studio window and toggle Freeze Frame, Privacy Cover, or individual body-part overlays straight from the menu bar.",
      },
      {
        title: "Mirror, Freeze Frame & Privacy Cover",
        description:
          "Flip your feed horizontally, freeze a moment on screen, or drop in a Platenic standby Privacy Cover in one click whenever you need to step away.",
      },
      {
        title: "On-Device Person Tracking",
        description:
          "Tracks face landmarks and body regions smoothly on your Mac with temporal smoothing and dropout hold frames, with zero cloud uploads or accounts.",
      },
      {
        title: "Feedback-Loop Protection",
        description:
          "Automatically excludes Platenic Stage Camera from the input camera picker so you can never accidentally route the virtual output back into itself.",
      },
    ],
    privacyHighlights: [
      "All camera frames, face tracking, and overlay rendering stay strictly on your Mac.",
      "Zero analytics SDKs, advertising identifiers, cloud processing, or third-party trackers.",
      "No user accounts, recordings, or personal data collection of any kind.",
      "Overlay preferences are stored locally on-device using standard system preferences.",
    ],
    faqs: [
      {
        question: "Which Macs are supported by Stage?",
        answer:
          "Stage requires a Mac with Apple silicon running macOS 26 or later.",
      },
      {
        question: "How do I enable Platenic Stage Camera in Zoom, FaceTime, or Meet?",
        answer:
          "Platenic Stage activates its Camera Extension automatically on launch. When prompted, click Open Extension Settings to approve it in System Settings under Login Items & Extensions, then pick Platenic Stage Camera in your video call app.",
      },
      {
        question: "Can I style Eyes, Hair, Ears, and Body separately?",
        answer:
          "Yes. Each body part has its own enable toggle, style catalog, color tint preset, and intensity slider, so changing one part never affects the others.",
      },
      {
        question: "Does Stage upload my video or include a virtual microphone?",
        answer:
          "No video ever leaves your Mac — everything runs strictly on-device. Stage v1 focuses solely on the virtual camera; virtual audio is not included.",
      },
    ],
    manual: {
      intro:
        "Stage turns your Mac webcam into Platenic Stage Camera with independent, on-device virtual overlays for Eyes, Hair, Ears, and Body. Configure looks in Stage Studio, then flip overlays, Freeze Frame, or Privacy Cover straight from the menu bar.",
      sections: [
        {
          id: "overview",
          title: "1. Stage Studio & Virtual Camera Setup",
          summary:
            "Stage Studio pairs a live 16:9 preview with an inspector sidebar so you can dial in each body-part overlay before joining a call.",
          steps: [
            "Open Stage Studio, grant Camera permission, and select your physical webcam (Stage excludes its own virtual output to prevent feedback loops).",
            "Platenic Stage activates the virtual camera automatically; if approval is needed, click Open Extension Settings and allow it under System Settings → General → Login Items & Extensions.",
            "Choose Platenic Stage Camera as your video source in FaceTime, Zoom, Teams, Google Meet, Discord, or OBS.",
          ],
          media: [
            {
              id: "studio-overlays",
              kind: "screenshot",
              alt: "Stage macOS studio window in dark mode with active virtual camera overlays and inspector controls",
              caption: "Stage Studio with independent Eyes, Ears, and Body overlays active.",
              files: {
                webp: "/assets/manual/stage/studio-overlays.webp",
              },
            },
          ],
        },
        {
          id: "controls",
          title: "2. Privacy Cover, Freeze Frame & Mirror",
          summary:
            "Step away from a meeting cleanly using the one-click Privacy Cover standby frame, or hold a single frame without pausing the call.",
          steps: [
            "Toggle Mirror Horizontal to match natural self-view orientation during calls.",
            "Engage Freeze Frame to hold the current composited frame on screen while adjusting your desk or lighting.",
            "Enable Privacy Cover to replace the live feed immediately with the calm Platenic standby slate.",
          ],
          media: [
            {
              id: "studio-privacy-cover",
              kind: "screenshot",
              alt: "Stage macOS studio window in dark mode showing Privacy Cover active",
              caption: "One-click Privacy Cover standby screen for stepping away from a call.",
              files: {
                webp: "/assets/manual/stage/studio-privacy-cover.webp",
              },
            },
          ],
        },
        {
          id: "menubar",
          title: "3. Menu Bar Quick Controls",
          summary:
            "Keep Stage Studio tucked out of the way during calls and switch overlays, Freeze Frame, or Privacy Cover straight from the menu bar popover.",
          steps: [
            "Click the Stage viewfinder icon in the macOS menu bar to open quick controls.",
            "Toggle Eyes, Hair, Ears, or Body independently without switching away from your video call window.",
            "Click Reset All Overlays to return instantly to an unstyled camera feed.",
          ],
          media: [
            {
              id: "menubar-quick-controls",
              kind: "screenshot",
              alt: "Stage macOS menu bar quick-toggle popover in dark mode",
              caption: "Menu bar popover for instant Freeze Frame, Privacy Cover, and overlay toggles.",
              files: {
                webp: "/assets/manual/stage/menubar-quick-controls.webp",
              },
            },
          ],
        },
        {
          id: "overlays",
          title: "4. Mixing Independent Part Overlays",
          summary:
            "Each body part has its own enable switch, style catalog, color tint preset, and intensity slider so changes never interfere across parts.",
          steps: [
            "Enable only the parts you want — for example, subtle Eyes tinting with Hair and Ears turned off.",
            "Adjust the intensity slider to blend overlays naturally with your lighting and camera angle.",
            "Watch how Privacy Cover and Freeze Frame override the live stream instantaneously when needed.",
          ],
          media: [
            {
              id: "overlay-switching",
              kind: "animation",
              alt: "Animated Stage studio walkthrough toggling Eyes, Hair, Ears, Body overlays, Freeze Frame, and Privacy Cover",
              caption: "Switching body-part overlays, engaging Freeze Frame, and toggling Privacy Cover.",
              files: {
                mp4: "/assets/manual/stage/overlay-switching.mp4",
                webm: "/assets/manual/stage/overlay-switching.webm",
                poster: "/assets/manual/stage/overlay-switching-poster.webp",
              },
            },
          ],
        },
      ],
      settings: [
        {
          name: "Input Camera",
          options: "Connected physical Mac cameras",
          defaultValue: "System default webcam",
          description: "Selects the capture device. Platenic Stage Camera is automatically excluded to prevent loops.",
        },
        {
          name: "Eyes / Hair / Ears / Body",
          options: "Independent toggle, style, color tint, intensity (0–100%)",
          defaultValue: "Off",
          description: "Applies independent per-part overlays without affecting any other region.",
        },
        {
          name: "Mirror Horizontal",
          options: "On · Off",
          defaultValue: "On",
          description: "Flips both the Studio preview and virtual camera frame horizontally for natural self-view.",
        },
        {
          name: "Freeze Frame",
          options: "On · Off",
          defaultValue: "Off",
          description: "Holds the current composited output frame until released.",
        },
        {
          name: "Privacy Cover",
          options: "On · Off",
          defaultValue: "Off",
          description: "Stops the hardware camera (turning off its indicator LED) and replaces the outgoing video stream immediately with a calm standby screen.",
        },
        {
          name: "Virtual Audio",
          options: "Not included in v1",
          defaultValue: "—",
          description: "Stage v1 handles video only; continue using your Mac's microphone input in call apps.",
        },
      ],
      tips: [
        "If Platenic Stage Camera does not appear in a call app, restart that app after approving the extension in System Settings.",
        "Good front lighting stabilizes face and body tracking and keeps overlays locked smoothly as you move.",
        "Every preference is saved locally on your Mac; Stage never uploads video or tracks usage.",
      ],
    },
  },
  {
    slug: "guard",
    name: "Platenic Guard",
    tagline: "Private motion and Bluetooth security camera for iPhone and iPad.",
    summary:
      "Turn an iPhone or iPad into an on-device security camera triggered by camera motion detection or Bluetooth Low Energy (BLE) — recording video clips strictly to a local in-app Event Library.",
    platform: "ios",
    platformLabel: "iOS 26+",
    category: "Utilities",
    deviceRequirement:
      "Platenic Guard requires an iPhone or iPad with a built-in video camera running iOS 26 or later.",
    privacySummary:
      "All camera frames, motion detection, and Bluetooth triggers run strictly on-device with zero cloud uploads or tracking. Recorded clips stay inside your local in-app Event Library, are excluded from iCloud Backup (clips are removed if you uninstall the app), and Guard never accesses Apple Photos.",
    status: "In Development",
    routes: {
      detail: "/guard/",
      manual: "/guard/manual/",
      privacy: "/guard/privacy/",
      support: "/guard/support/",
    },
    features: [
      {
        title: "On-Device Motion Detection",
        description:
          "Detects movement in real time using frame differencing with Low, Medium, and High sensitivity presets, warmup frames, and spike debouncing.",
      },
      {
        title: "Encrypted BLE Remote Triggers",
        description:
          "Trigger recordings manually using a paired Bluetooth Low Energy (BLE) button or a second iPhone or iPad running Platenic Guard in Remote Mode with encrypted OS bonding.",
      },
      {
        title: "Fixed & Motion-Extended Clips",
        description:
          "Capture video clips for a fixed duration (5–300 seconds) or extend recording automatically while motion continues, with configurable cooldown.",
      },
      {
        title: "Local In-App Event Library",
        description:
          "Browse, filter by Motion or Bluetooth trigger, play back inline, export via the system share sheet, delete clips, and prune automatically by capacity.",
      },
      {
        title: "Low-Power Dim & Optional Audio",
        description:
          "Dim the screen while armed with a subtle status indicator and VoiceOver-accessible double-tap wake, and opt in to microphone audio recording (Off by default).",
      },
      {
        title: "Private by Architecture",
        description:
          "Processes every frame and Bluetooth signal strictly on-device with zero cloud uploads, iCloud Backup exclusion, no accounts, no trackers, and zero Apple Photos library access.",
      },
    ],
    privacyHighlights: [
      "All camera frames, motion analysis, and Bluetooth triggers remain strictly on your device.",
      "Zero analytics SDKs, advertising identifiers, cloud servers, or third-party trackers.",
      "Recorded video clips live exclusively in your local in-app Event Library, excluded from iCloud Backup — never Apple Photos.",
      "Remote Bluetooth commands require encrypted OS-level pairing and bonding.",
      "No user accounts, remote telemetry, or personal data collection of any kind.",
    ],
    faqs: [
      {
        question: "Which devices support Platenic Guard?",
        answer:
          "Platenic Guard requires an iPhone or iPad with a built-in video camera running iOS 26 or later.",
      },
      {
        question: "How does the Bluetooth trigger work?",
        answer:
          "Platenic Guard uses encrypted Bluetooth Low Energy (BLE) pairing so you can connect a BLE trigger button or run Platenic Guard in Remote Mode on a second iPhone or iPad to arm, disarm, trigger, and stop recordings.",
      },
      {
        question: "Where are recorded video clips saved?",
        answer:
          "Clips are saved strictly inside Platenic Guard's local in-app Event Library within the app sandbox and excluded from iCloud Backup. Guard never accesses Apple Photos; export important clips via the system share sheet before uninstalling.",
      },
      {
        question: "Is audio recorded by default?",
        answer:
          "No. Audio Recording defaults to Off. If you opt in and deny microphone permission, Platenic Guard gracefully records video-only clips.",
      },
    ],
    manual: {
      intro:
        "Platenic Guard turns an iPhone or iPad into a private, on-device security camera triggered by camera motion detection or encrypted Bluetooth Low Energy (BLE). Recorded clips remain exclusively inside the in-app Event Library — excluded from iCloud Backup and never accessing Apple Photos.",
      sections: [
        {
          id: "camera",
          title: "1. Camera Mode, Motion Meter & Arming",
          summary:
            "Stay in Camera mode to arm your device, watch the live 8-step motion meter against the active trigger threshold, and monitor recording state at a glance.",
          steps: [
            "Position your iPhone or iPad on a steady surface and pick front or rear camera with the camera switch button.",
            "Choose Motion sensitivity (Low, Medium, or High) and review the amber threshold bar inside the 8-step motion meter.",
            "Tap Arm to start the arming delay countdown; once armed, Platenic Guard records automatically when motion crosses the threshold.",
          ],
          media: [
            {
              id: "camera-armed",
              kind: "screenshot",
              alt: "Platenic Guard iOS Camera mode armed in dark mode with motion level bar and controls",
              caption: "Armed Camera mode with live 8-step motion meter and sensitivity control.",
              files: {
                webp: "/assets/manual/guard/camera-armed.webp",
              },
            },
            {
              id: "camera-recording",
              kind: "screenshot",
              alt: "Platenic Guard iOS Camera mode actively recording a clip in dark mode",
              caption: "Active motion-triggered recording saving straight to the local Event Library.",
              files: {
                webp: "/assets/manual/guard/camera-recording.webp",
              },
            },
            {
              id: "arm-and-motion-trigger",
              kind: "animation",
              alt: "Animated loop of Platenic Guard motion meter triggering a recording and saving a local clip",
              caption: "Motion rising across the trigger threshold, recording, and saving locally.",
              files: {
                mp4: "/assets/manual/guard/arm-and-motion-trigger.mp4",
                webm: "/assets/manual/guard/arm-and-motion-trigger.webm",
                poster: "/assets/manual/guard/arm-and-motion-trigger-poster.webp",
              },
            },
          ],
        },
        {
          id: "remote",
          title: "2. Remote Mode & Encrypted Bluetooth LE Triggers",
          summary:
            "Switch a second iPhone or iPad to Remote Mode — or pair a compatible BLE trigger button — to arm, disarm, trigger recordings, and check live camera status.",
          steps: [
            "Select Remote in the top mode switcher on your controller device.",
            "Pick a nearby Platenic Guard camera discovered over Bluetooth Low Energy and complete the one-time encrypted pairing prompt.",
            "Use Trigger Record, Disarm, or Reconnect directly over BLE without Wi-Fi or cloud accounts.",
          ],
          media: [
            {
              id: "remote-mode",
              kind: "screenshot",
              alt: "Platenic Guard iOS Remote mode in dark mode for Bluetooth camera control",
              caption: "Remote mode discovers nearby Platenic Guard cameras over Bluetooth LE.",
              files: {
                webp: "/assets/manual/guard/remote-mode.webp",
              },
            },
          ],
        },
        {
          id: "settings",
          title: "3. Triggers, Recording & Battery Settings",
          summary:
            "Balance detection responsiveness and unattended battery life by tuning motion sensitivity, fixed or motion-extended clip duration, and power-saving options.",
          steps: [
            "Enable Motion Trigger, Bluetooth Trigger, or both depending on how you deploy the camera.",
            "Select Fixed duration (5–300 s) or Motion-Extended recording with configurable base/max length, arming delay, and cooldown.",
            "Turn on Low-Power BLE Standby, Proximity Screen-Off, and Auto-Disarm Battery Guard for long unattended sessions.",
          ],
          media: [
            {
              id: "settings-battery",
              kind: "screenshot",
              alt: "Platenic Guard iOS Settings screen showing trigger, recording, and battery conservation options",
              caption: "Trigger, Recording Duration, and Battery & Power settings overview.",
              files: {
                webp: "/assets/manual/guard/settings-battery.webp",
              },
            },
          ],
        },
        {
          id: "library",
          title: "4. Local In-App Event Library",
          summary:
            "Every recorded clip stays sandboxed inside Platenic Guard's Event Library (excluded from iCloud Backup). Filter by Motion or Bluetooth trigger, review inline, export selectively via the system share sheet, or prune automatically.",
          steps: [
            "Open Library from the bottom control bar to browse saved clips chronologically.",
            "Filter by All, Motion, or Bluetooth to locate specific events quickly.",
            "Share or delete clips individually — Platenic Guard never requests access to Apple Photos.",
          ],
          media: [
            {
              id: "event-library",
              kind: "screenshot",
              alt: "Platenic Guard iOS local Event Library displaying recorded Motion and Bluetooth clips",
              caption: "Local in-app Event Library with Motion and Bluetooth filters — never touches Apple Photos.",
              files: {
                webp: "/assets/manual/guard/event-library.webp",
              },
            },
          ],
        },
      ],
      settings: [
        {
          name: "Motion Trigger",
          options: "On · Off",
          defaultValue: "On",
          description: "Enables real-time on-device frame differencing with warmup frames and spike debouncing.",
        },
        {
          name: "Motion Sensitivity",
          options: "Low · Medium · High",
          defaultValue: "Medium",
          description: "Adjusts the trigger threshold marker on the live 8-step motion meter.",
        },
        {
          name: "Bluetooth Trigger",
          options: "On · Off",
          defaultValue: "On",
          description: "Listens for paired BLE buttons and encrypted Remote Mode commands (overrides cooldown for manual triggers).",
        },
        {
          name: "Recording Mode & Duration",
          options: "Fixed (5–300 s) · Motion-Extended",
          defaultValue: "Fixed (30 s)",
          description: "Controls whether clips stop after a fixed length or keep extending while motion continues.",
        },
        {
          name: "Arming Delay & Cooldown",
          options: "Configurable seconds",
          defaultValue: "5 s delay · 5 s cooldown",
          description: "Gives you time to leave the frame before arming and avoids rapid back-to-back motion triggers.",
        },
        {
          name: "Monitoring Rate",
          options: "Low · Balanced · Responsive (fps)",
          defaultValue: "4 fps",
          description: "Controls how frequently frames are sampled while armed to balance battery life and responsiveness.",
        },
        {
          name: "Low-Power BLE Standby",
          options: "On · Off",
          defaultValue: "On",
          description: "Suspends the camera feed when only Bluetooth triggers are active to reduce power draw.",
        },
        {
          name: "Proximity Screen-Off & Low-Power Dim",
          options: "On · Off",
          defaultValue: "On",
          description: "Dims the screen with a subtle indicator while armed (double-tap or VoiceOver action to wake) to save OLED battery.",
        },
        {
          name: "Auto-Disarm Battery Guard",
          options: "Configurable % threshold",
          defaultValue: "5%",
          description: "Automatically disarms monitoring before battery drains completely.",
        },
        {
          name: "Storage Budget & Low-Space Guard",
          options: "500 MB · 1 GB · 2 GB · 5 GB · 10 GB",
          defaultValue: "2 GB",
          description: "Automatically prunes oldest clips when the budget is exceeded and pauses recording if free device storage falls below 250 MB.",
        },
        {
          name: "Audio Recording",
          options: "On · Off",
          defaultValue: "Off",
          description: "Opt-in microphone capture (permission requested only when enabled); cleanly records video-only if Off or denied.",
        },
      ],
      tips: [
        "For long unattended runs, turn on Airplane Mode with Bluetooth enabled and iOS Low Power Mode.",
        "Use Low-Power Dim with a double-tap wake gesture (or VoiceOver action) to reduce display energy overnight.",
        "Export important clips via the share sheet — clips are excluded from iCloud Backup and removed if you uninstall Platenic Guard.",
      ],
    },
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
