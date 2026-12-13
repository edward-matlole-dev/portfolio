# Security Policy

## Scope & Architecture

This portfolio is built as a zero-server static export (`output: 'export'` in `next.config.ts`) with no backend runtime, database, authentication endpoints, or server-side secrets.

Key security and privacy controls enforced in this repository:

- **No committed secrets:** `.env*`, private keys, and certificates are excluded via `.gitignore` and never stored in version control.
- **HTTP security headers:** `vercel.json` and `public/_headers` configure HSTS, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, and `Permissions-Policy`.
- **Sandboxed interactive demo:** `/demos/sa-health-plus-showcase.html` uses strictly synthetic data, zero external CDN scripts, HTML-escaped dynamic outputs, its own restrictive CSP meta tag, and is embedded inside a `sandbox="allow-scripts"` iframe without `allow-same-origin`.
- **Personal privacy (POPIA):** No personal phone number, home street address, South African ID number, or student number is published on the site or in the public CV PDF.
- **Automated checks:** GitHub Actions CI runs `npm audit --audit-level=high`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` on every push and pull request; Dependabot monitors npm and Actions dependencies weekly.

## Reporting a Vulnerability

If you spot a security or privacy issue in this portfolio or any linked demo, please report it responsibly by emailing **edwardmatlole1221@gmail.com** with reproduction details. I will acknowledge reports promptly and remediate confirmed issues cleanly.
