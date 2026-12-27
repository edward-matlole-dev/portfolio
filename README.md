# Matlole Edward Rabopape | Security, Network & Full-Stack Systems Portfolio

A fast, zero-server static export **Next.js 16 + React 19 + TypeScript + Tailwind CSS 4** portfolio showcasing full-stack systems engineering, Row-Level Security database architecture, Java and MySQL software design, and isolated VirtualBox security and networking labs.

## Included Case Studies

1. **SA Health+** (`/projects/sa-health-plus/`): Flagship offline South African primary health care platform (Next.js 16 Staff Portal + 5-language Expo SDK 58 Patient App + PostgreSQL 17 with 68 migrations, 37/37 RLS tables, 11 Deno Edge Functions, ES256/AES-256-GCM offline vault, POPIA blind token transfers, and 14/14 automated live database test suites).
2. **HealthFirst Pharmacy Inventory Management System (PIMS)** (`/projects/pharmacy-inventory-system/`): Standalone Java 17 Swing + FlatLaf desktop inventory and Point of Sale suite backed by a 5-table MySQL 8.0 (`pims_db`) schema via JDBC with atomic checkout transactions and 4 operational reports.
3. **Smart Pantry Manager** (`/projects/smart-pantry-manager/`): Offline Java Android (API 24+) pantry inventory and strict recipe matching app backed by local SQLite (`smart_pantry.db`), 18 starter recipes, Material 3 Day/Night themes, and 27 JVM unit tests.
4. **VirtualBox Ethical Hacking & Network Lab** (`/projects/virtualbox-network-security-lab/`): Isolated Oracle VirtualBox multi-VM topology routed via pfSense with Kali Linux, hardened Ubuntu, and Metasploitable / DVWA targets aligned with CompTIA A+ & Network+ (N10-009).

## Security & Privacy Controls

Even as a static portfolio, this repository enforces baseline application security and POPIA privacy hygiene:

- **Zero secrets & zero server surface:** Static export (`./out`) with no database or API keys; `.env*`, private keys, and internal handover notes are ignored via `.gitignore`.
- **Production HTTP security headers:** Configured in `vercel.json` and `public/_headers` (Netlify) with HSTS (`max-age=63072000; includeSubDomains; preload`), `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, and `Permissions-Policy`.
- **Sandboxed, XSS-hardened interactive demo:** `public/demos/sa-health-plus-showcase/index.html` (`/demos/sa-health-plus-showcase/`) runs completely offline with synthetic data only, zero external CDN scripts, HTML-escaped user inputs (`escapeHtml()`), its own restrictive CSP meta tag, and iframe isolation (`sandbox="allow-scripts"`, `referrerPolicy="no-referrer"`, no `allow-same-origin`).
- **Automated dependency & build hygiene:** `.github/workflows/ci.yml` runs `npm audit --audit-level=high`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` on every push/PR; `.github/dependabot.yml` tracks weekly npm and GitHub Actions updates. See `SECURITY.md` for vulnerability reporting.
- **POPIA & personal privacy:** Home address, phone number, SA ID number, and student numbers are intentionally omitted from the site and public CV PDF (`public/Matlole_Edward_Rabopape_CV.pdf`).

## Local Development & Verification

```bash
npm install
npm run dev          # Local dev server -> http://localhost:3000
npm audit            # Check dependency advisories
npx tsc --noEmit     # Strict TypeScript check
npm run lint         # ESLint check
npm run build        # Static export into ./out
```

## Updating Content, Screenshots & CV

- **Profile & Links:** Edit `src/data/profile.ts`.
- **Projects & Case Studies:** Edit or append a typed `Project` object in `src/data/projects.ts`. Next.js automatically generates its homepage card, static `/projects/<slug>/` route, Open Graph metadata, and `"Next Project"` navigation link.
- **Swapping Live Screenshots:** Replace or add images under `public/images/projects/<project-slug>/` and update `src` in `src/data/projects.ts`. The lightbox gallery (`src/components/ScreenshotGallery.tsx`) works with both `.svg` architectural visuals and `.png`/`.webp` screenshots.
- **Updating Public CV PDF:** Replace `public/Matlole_Edward_Rabopape_CV.pdf` with a phone and street address redacted PDF export whenever needed.

## Environment Variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://edward-matlole-dev.github.io/portfolio` | Sets `metadataBase` for canonical URLs, Open Graph, and Twitter Card previews (`public/og-image.png`). Override with your Vercel, Netlify, or custom domain URL. |

## Deployment (Free Static Hosting)

`next.config.ts` is configured with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`, outputting pure static HTML, CSS, and JS into `./out`.

### Option 1: Vercel (Recommended)

1. Push this repository to GitHub (`git remote add origin https://github.com/edward-matlole-dev/portfolio.git && git push -u origin main`).
2. Import the repository in **Vercel** (`Add New -> Project`).
3. Keep the detected Next.js settings (or set Build Command `npm run build`, Output Directory `out`). `vercel.json` applies all production HTTP security headers automatically.
4. Add environment variable `NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app` (or your custom domain).
5. Deploy. Every push to `main` automatically rebuilds and publishes `./out` over HTTPS.

### Option 2: Netlify

1. Connect the GitHub repository in **Netlify** (`Add new site -> Import an existing project`).
2. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
3. `public/_headers` is copied into `./out/_headers` automatically to enforce production security headers.
4. Add environment variable `NEXT_PUBLIC_SITE_URL=https://<your-site>.netlify.app` and deploy.

### Option 3: GitHub Pages (`./out` via GitHub Actions)

1. In your GitHub repo go to **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
2. Add `.github/workflows/deploy-pages.yml` using `actions/checkout@v4`, `actions/setup-node@v4`, `npm ci`, `npm run build`, `actions/upload-pages-artifact@v3` (`path: ./out`), and `actions/deploy-pages@v4`.

> **Note for GitHub Pages project subpaths:** Hosting at a root domain (Vercel, Netlify, custom domain, or a `edward-matlole-dev.github.io` user site repo) serves `/images/...` and `/Matlole_Edward_Rabopape_CV.pdf` directly from `/`. If you publish under a subpath like `/portfolio/`, either use Vercel/Netlify (recommended) or configure `basePath: '/portfolio'` and `assetPrefix: '/portfolio/'` in `next.config.ts`.
