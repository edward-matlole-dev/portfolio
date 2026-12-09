# Matlole Edward Rabopape — Security, Network & Full-Stack Systems Portfolio

A fast, zero-server static-export **Next.js 16 + React 19 + TypeScript + Tailwind CSS 4** portfolio showcasing full-stack systems engineering, RLS-hardened database architecture, Java/MySQL software design, and isolated VirtualBox security & networking labs.

## Included Case Studies

1. **SA Health+** (`/projects/sa-health-plus/`) — Flagship offline-first South African primary health care platform (Next.js 16 Staff Portal + 5-language Expo SDK 58 Patient App + PostgreSQL 17 with 68 migrations, 37/37 RLS tables, 11 Deno Edge Functions, ES256/AES-256-GCM offline vault, POPIA blind-token transfers, and 14/14 automated live-DB test suites).
2. **HealthFirst Pharmacy Inventory Management System (PIMS)** (`/projects/pharmacy-inventory-system/`) — Standalone Java 17 Swing + FlatLaf desktop inventory & POS suite backed by a 5-table MySQL 8.0 (`pims_db`) schema via JDBC with atomic checkout transactions and 4 operational reports.
3. **Smart Pantry Manager** (`/projects/smart-pantry-manager/`) — Offline-first Java Android (API 24+) pantry inventory & strict recipe-matching app backed by local SQLite (`smart_pantry.db`), 18 starter recipes, Material 3 Day/Night themes, and 27 JVM unit tests.
4. **VirtualBox Ethical Hacking & Network Lab** (`/projects/virtualbox-network-security-lab/`) — Isolated Oracle VirtualBox multi-VM topology routed via pfSense with Kali Linux, hardened Ubuntu, and Metasploitable / DVWA targets aligned with CompTIA A+ & Network+ (N10-009).

## Local Development & Verification

```bash
npm install
npm run dev          # Local dev server -> http://localhost:3000
npx tsc --noEmit     # Strict TypeScript check
npm run lint         # ESLint check
npm run build        # Static export into ./out
```

## Updating Content, Screenshots & CV

- **Profile & Links:** Edit `src/data/profile.ts`.
- **Projects & Case Studies:** Edit or append a typed `Project` object in `src/data/projects.ts`. Next.js automatically generates its homepage card, static `/projects/<slug>/` route, Open Graph metadata, and `"Next Project"` navigation link.
- **Swapping Live Screenshots:** Replace or add images under `public/images/projects/<project-slug>/` and update `src` in `src/data/projects.ts`. The click-to-zoom lightbox gallery (`src/components/ScreenshotGallery.tsx`) works with both `.svg` architectural previews and `.png`/`.webp` screenshots.
- **Updating Public CV PDF:** Replace `public/Matlole_Edward_Rabopape_CV.pdf` with a phone- and street-address-redacted PDF export whenever needed.

## Environment Variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://edward-matlole-dev.github.io/portfolio` | Sets `metadataBase` for canonical URLs, Open Graph, and Twitter Card previews (`public/og-image.png`). Override with your Vercel, Netlify, or custom domain URL. |

## Deployment (Free Static Hosting)

`next.config.ts` is configured with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`, outputting pure static HTML/CSS/JS into `./out`.

### Option 1: Vercel (Recommended)

1. Push this repository to GitHub (`git remote add origin https://github.com/edward-matlole-dev/portfolio.git && git push -u origin main`).
2. Import the repository in **Vercel** (`Add New -> Project`).
3. Keep the detected Next.js settings (or set Build Command `npm run build`, Output Directory `out`).
4. Add environment variable `NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app` (or your custom domain).
5. Deploy — every push to `main` automatically rebuilds and publishes `./out`.

### Option 2: Netlify

1. Connect the GitHub repository in **Netlify** (`Add new site -> Import an existing project`).
2. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://<your-site>.netlify.app`.
4. Deploy.

### Option 3: GitHub Pages (`./out` via GitHub Actions)

1. In your GitHub repo go to **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
2. Add `.github/workflows/deploy-pages.yml`:

```yaml
name: Deploy Static Portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          NEXT_PUBLIC_SITE_URL: https://edward-matlole-dev.github.io/portfolio
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

> **Note for GitHub Pages project subpaths:** Hosting at a root domain (Vercel, Netlify, custom domain, or a `edward-matlole-dev.github.io` user-site repo) serves `/images/...` and `/Matlole_Edward_Rabopape_CV.pdf` directly from `/`. If you publish under a subpath like `/portfolio/`, either use Vercel/Netlify (recommended) or configure `basePath: '/portfolio'` and `assetPrefix: '/portfolio/'` in `next.config.ts` and prefix public asset links accordingly.
