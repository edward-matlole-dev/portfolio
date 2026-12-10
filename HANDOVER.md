# Portfolio Session Handover (`C:\Users\Matlole\Music\portfolio`)

> **Purpose:** Clean context bridge so a new dedicated agent chat opened inside `C:\Users\Matlole\Music\portfolio` can pick up immediately without needing the earlier `sa-health-plus` conversation history.

---

## 1. Current State of `C:\Users\Matlole\Music\portfolio`

- **Repository Status:** Standalone Git repository (`main`, initial build commit `8e544e6`), completely decoupled from the sibling `C:\Users\Matlole\Music\sa-health-plus` repository.
- **Stack:** Next.js `16.5.1` (App Router, Turbopack), React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), ESLint `10` (`eslint-config-next`).
- **Static Export Configuration (`next.config.ts`):**
  - `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.
  - Builds zero-server static HTML/CSS/JS into `./out`, ready for free deployment on **Vercel**, **Netlify**, or **GitHub Pages**.
- **Design System (`src/app/globals.css`, `src/app/layout.tsx`, `src/components/ThemeProvider.tsx`):**
  - Class-based Light & Dark mode (`@custom-variant dark (&:where(.dark, .dark *));`) with `prefers-color-scheme` fallback, `localStorage('mer-portfolio-theme')` persistence, and an inline head script preventing theme flicker.
  - Fonts: `Plus Jakarta Sans` + `JetBrains Mono` via `next/font/google`, keyboard focus rings, and a skip-to-content link.

### File Tree
```text
C:\Users\Matlole\Music\portfolio\
├── HANDOVER.md                            # This handover guide
├── README.md                              # Setup, adding projects & static deployment guide
├── next.config.ts                         # output: 'export', trailingSlash: true, images.unoptimized: true
├── package.json                           # dev, build, start, lint
├── tsconfig.json                          # @/* -> ./src/*
├── eslint.config.mjs
├── public/                                # Static assets (add project screenshots under public/images/projects/)
└── src/
    ├── data/
    │   ├── profile.ts                     # Matlole Edward Rabopape bio, competencies, timeline & public contact links
    │   └── projects.ts                    # Typed Project[] registry (flagship SA Health+ + 2 template slots)
    ├── components/
    │   ├── ThemeProvider.tsx              # Light/Dark mode context & persistence
    │   ├── Navbar.tsx                     # Sticky nav, mobile drawer & theme toggle
    │   ├── Footer.tsx                     # Clean footer with Email, GitHub, LinkedIn & SA Health+ links
    │   ├── ArchitectureDiagram.tsx        # Visual 2-app + PostgreSQL 17 topology diagram for SA Health+
    │   ├── ProjectCard.tsx                # Reusable project card with status badge, metrics & stack pills
    │   └── ProjectsSection.tsx            # Client-side category filter tabs (All / Full-Stack / Database / Security)
    └── app/
        ├── globals.css                    # Light/Dark CSS custom properties & grid backdrop
        ├── layout.tsx                     # Root metadata, fonts, no-FOUC theme script, Navbar & Footer
        ├── page.tsx                       # Home: Hero, 3 Competencies, SA Health+ Spotlight, Projects Grid, Timeline, Contact
        ├── not-found.tsx                  # 404 fallback page
        └── projects/[slug]/
            └── page.tsx                   # Static-generated (generateStaticParams) case study + Next Project navigation
```

### Verified Commands (All Passing with 0 Errors / 0 Warnings)
```powershell
npx tsc --noEmit   # TypeScript check -> PASS
npm run lint       # ESLint -> PASS
npm run build      # Static export into ./out (/, /_not-found, /projects/sa-health-plus, /projects/pharmacy-inventory-system, /projects/virtualbox-network-security-lab) -> PASS
npm run dev        # Local dev server -> http://localhost:3000
```

---

## 2. Completed vs. Pending Items

### Completed
- **Owner Profile (`src/data/profile.ts`):** Verified details for **Matlole Edward Rabopape** (Johannesburg, South Africa; Richfield BSc IT completed Dec 2026 / graduation June 2027, 67.50% avg, 81% Cyber Security, 78% Programming 512, 74% Cloud Computing, 71% Data Manipulation & Visualisation; **CompTIA A+ & Network+ (N10-009) — In Progress**; Bühler Group vacation work & stock-taking experience; `edwardmatlole1221@gmail.com`, LinkedIn, GitHub — phone number & street address intentionally omitted for public privacy).
- **All 4 Full Technical Case Studies (`src/data/projects.ts`):**
  - `sa-health-plus`: 100% verified baseline (`68` SQL migrations, `37/37` RLS tables + `private.offline_hmac_keys`, `38` client RPCs / `60` `SECURITY DEFINER` functions, `11` Deno Edge Functions, `21` Staff Portal routes, `13` Expo screens across `5` SA languages, `15` DoH categories / `116` e-TIC / `89/89` SA STG vitals parity, ES256 8h leases + PBKDF2/AES-256-GCM vault, blind-token inter-clinic transfers, cascading NDoH geographic analytics with `< 5` suppression, and `14/14` automated backend test suites) + browser-rendered HiDPI UI PNGs matching the interactive demo.
  - `pharmacy-inventory-system` (**HealthFirst PIMS**): Java 17 + Swing + FlatLaf + MySQL 8.0 (`pims_db`, 5 tables) + atomic JDBC checkout + Admin/Cashier dashboards + 4 live reports + 6 original PIMS desktop screenshots (local deliverable, not hosted on GitHub).
  - `smart-pantry-manager`: Offline-first Java Android (API 24+) + SQLite (`smart_pantry.db`, 3 tables) + 18 seeded recipes + strict Ready vs. Almost There `RecipeMatcher` + 27 JVM unit tests + Material 3 Light/Dark UI, linked to `https://github.com/edward-matlole-dev/SmartPantryManager` with 4 real Android screenshot showcases extracted from the Mobile App Development report.
  - `virtualbox-network-security-lab`: Oracle VirtualBox Internal/Host-Only isolated sandbox with pfSense firewall/router, Kali Linux (`Nmap`, `Wireshark`), hardened Ubuntu, Metasploitable & DVWA (OWASP Top 10), plus dedicated inline SVG network topology diagram (`src/components/VirtualBoxTopologyDiagram.tsx`) — local VM lab environment, not hosted on GitHub.
- **Screenshot Gallery & Lightbox (`src/components/ScreenshotGallery.tsx` + `public/images/projects/`):** Responsive click-to-zoom lightbox modal with keyboard navigation and 8 bespoke SVG architectural/UI preview visuals ready to swap with live PNG captures anytime.
- **CV Download, OG Social Card & Favicon:** Privacy-safe public PDF CV (`public/Matlole_Edward_Rabopape_CV.pdf`) wired to Hero, Contact, and Footer; static 1200×630 Open Graph preview (`public/og-image.png`) + Open Graph/Twitter metadata with `NEXT_PUBLIC_SITE_URL` override in `src/app/layout.tsx` and `src/app/projects/[slug]/page.tsx`; custom `MR` SVG & ICO favicons (`src/app/icon.svg`, `src/app/favicon.ico`).
- **Deployment Guide & Build Verification:** Updated `README.md` with Vercel, Netlify, and GitHub Pages (`./out`) guides; verified clean `tsc`, `eslint`, and `next build` static export.

### Ready Next (Deployment & Optional Swaps)
1. **Publish Online (Free):** Create the GitHub repository, push `main`, and connect to **Vercel** (recommended), **Netlify**, or **GitHub Pages** (`./out`) with `NEXT_PUBLIC_SITE_URL` set.
2. **Optional Asset Swaps:** Replace `public/Matlole_Edward_Rabopape_CV.pdf` with your own phone/address-redacted CV PDF export or drop live PNG captures into `public/images/projects/` whenever ready.

---

## 3. Starter Prompt for the New Portfolio Chat

Copy and paste this into your brand-new agent chat opened in `C:\Users\Matlole\Music\portfolio`:

```text
Please read HANDOVER.md, src/data/profile.ts, and src/data/projects.ts to get full context on this standalone Next.js 16 static-export portfolio. Keep all metrics accurate and do not touch the sibling sa-health-plus repository. Let's continue from the Pending Items list—starting with [pick one: adding real SA Health+ screenshots / filling in the Pharmacy Inventory & VirtualBox Lab case studies / preparing GitHub + Vercel deployment].
```
