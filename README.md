# Platenic Website (`platenic.github.io`)

Official company website and Apple application portfolio for **Platenic**, hosted on GitHub Pages at [`https://platenic.github.io/`](https://platenic.github.io/) and governed by the **Spec-as-Source** workflow (`openspec/specs/`).

## Routes

- `/` — Company overview & filterable Apple app portfolio (**Ruler** and **Gauge**)
- `/ruler/` — Ruler app showcase (iOS 26+)
- `/ruler/privacy/` — Ruler App Store privacy policy
- `/ruler/support/` — Ruler App Store support & FAQ
- `/gauge/` — Gauge app showcase (macOS 26+)
- `/gauge/privacy/` — Gauge Mac App Store privacy policy
- `/gauge/support/` — Gauge Mac App Store support & FAQ
- `/privacy/` — Platenic company privacy policy
- `/support/` — Platenic company support & contact
- `/404.html` — Custom GitHub Pages 404 page

All internal links and asset references use root-relative paths so attaching the custom domain `platenic.com` later requires zero code changes.

## Tech Stack

- **Generator**: Zero-dependency Node.js 22+ ESM static site generator (`src/site/*.mjs`)
- **Design Tokens**: Aligned with `PlatenicDesignSystem` (accent `#00ccf0`, semantic status colors, spacing, radii, 44px touch targets, dark default + light theme)
- **Tests**: Node.js built-in test runner (`node --test tests/*.test.mjs`)
- **Deployment**: GitHub Actions Pages workflow (`.github/workflows/deploy-pages.yml`)

## Local Commands

```bash
# Build static site into dist/
node src/site/build.mjs --out dist

# Preview dist/ locally (Python 3 stdlib server)
python3 -m http.server 8080 --directory dist

# Run tests
node --test tests/*.test.mjs

# Spec-as-Source verification
./spec init
./spec check
openspec validate --all --strict
```

## Attaching Custom Domain `platenic.com` Later

1. In GitHub repository **Settings → Pages → Custom domain**, enter `platenic.com` (or commit a `CNAME` file containing `platenic.com` to the repository root or build output).
2. Configure DNS at your registrar (`A` records for GitHub Pages apex IPs or `CNAME` for `www.platenic.com` → `platenic.github.io`).
3. Enable **Enforce HTTPS** in Pages settings.
4. Optionally pass `--origin https://platenic.com` to `node src/site/build.mjs` in `.github/workflows/deploy-pages.yml` so canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml` emit the custom domain.

## Syncing Template Tooling

```bash
./spec sync-template --check
```
