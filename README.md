# Gold Class Banyo website

Astro static site, hosted on Cloudflare Workers (static assets), deployed from GitHub.

## First-time setup (Mac)

```bash
cd ~/business/website/gold-class-banyo
npm install
npx playwright install chromium
npm run dev            # http://localhost:4321
```

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload |
| `npm test` | Full test suite: type check, build, HTML, links, Playwright (desktop + mobile) |
| `npm run test:lighthouse` | Speed, accessibility and SEO scores (must be 90+) |
| `npm run test:launch` | Fails while any placeholder (TBC, empty booking/map) is left. Required for releases into `main` |

`git push` runs `npm test` first (Husky pre-push hook) and refuses to push if anything fails.

## Where to change things

| What | File |
| --- | --- |
| Address, phone, email, hours, Square booking link, map, socials | `src/data/business.ts` |
| Prices | `src/data/services.json` |
| Gallery photos | `src/assets/gallery/` + `src/data/gallery.ts` |
| Colours and fonts | `src/styles/global.css` |
| Page text | `src/pages/*.astro` |

## Branches

- `main` = live site (goldclassbanyo.com.au). Protected: changes only by pull request with green CI.
- `dev` = staging. Cloudflare gives it a stable preview URL.
- `feature/*` = one change each, pull request into `dev`.

Full guide: Gold Class Banyo website setup, build, test and deploy guide (Claude doc).
