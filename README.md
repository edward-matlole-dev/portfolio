# Matlole Edward Rabopape — Developer & Systems Portfolio

A fast, static-export **Next.js 16 + TypeScript + Tailwind CSS** portfolio showcasing systems engineering, database/application security, networking labs, and full-stack case studies—anchored by **SA Health+**.

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint check
npm run build    # Static export into ./out (deployable to Vercel, Netlify, or GitHub Pages)
```

## How to Add a New Project (Zero Page Boilerplate)

1. Open `src/data/projects.ts`.
2. Add a new typed `Project` object to the `PROJECTS` array (or replace one of the two pre-wired template slots: `pharmacy-inventory-system` or `virtualbox-network-security-lab` and remove `isTemplate: true`).
3. Run `npm run build` — Next.js automatically creates:
   - Its filterable card on the homepage (`/`),
   - Its static deep-dive case study route (`/projects/<slug>/`), and
   - Its spot in the `"Next Project"` navigation flow.

## Deployment (Free Static Hosting)

- **Vercel / Netlify:** Connect this repository and deploy with default Next.js build (`npm run build`, publish directory `out`).
- **GitHub Pages:** Upload the generated `./out` directory via GitHub Actions.
