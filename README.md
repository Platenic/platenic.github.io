# Platenic Website (`platenic.github.io`)

Official company website and Apple application portfolio for **Platenic**, hosted on GitHub Pages at [`https://platenic.com/`](https://platenic.com/) and governed by the **Spec-as-Source** workflow (`openspec/specs/`).

## Routes

- `/` — Company overview & filterable Apple app portfolio (**Platenic Ruler**, **Platenic Gauge**, **Platenic Stage**, **Platenic Guard**)
- `/<slug>/` — App showcase pages (`ruler`, `gauge`, `stage`, `guard`)
- `/<slug>/manual/` — Dark-mode user manuals
- `/<slug>/privacy/` — App Store privacy policies
- `/<slug>/support/` — App Store support & FAQs
- `/privacy/` — Platenic company privacy policy
- `/support/` — Platenic company support & contact
- `/terms/` — Terms of Use, Apple Standard EULA supplement, per-app disclaimers, and legal notice
- `/404.html` — Custom GitHub Pages 404 page

## Tech Stack

- **Generator**: Zero-dependency Node.js 22+ ESM static site generator (`src/site/*.mjs`)
- **Design Tokens**: Aligned with `PlatenicDesignSystem` (accent `#00ccf0`, semantic status colors, spacing, radii, 44px touch targets, dark default + light theme)
- **Tests**: Node.js built-in test runner (`node --test tests/*.test.mjs`)
- **Deployment**: GitHub Actions Pages workflow (`.github/workflows/deploy-pages.yml`)

## Local Commands

```bash
# Build static site into dist/
node src/site/build.mjs --out dist --origin https://platenic.com

# Preview dist/ locally (Python 3 stdlib server)
python3 -m http.server 8080 --directory dist

# Run tests
node --test tests/*.test.mjs

# Spec-as-Source verification
./spec check
openspec validate --all --strict
```

## Syncing Template Tooling

```bash
./spec sync-template --check
```
