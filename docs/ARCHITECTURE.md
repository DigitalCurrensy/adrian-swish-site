# Architecture

This repo is a Next.js 16 shell around one production HTML document.

It is not a CMS. It is not an API. It is not a database app.

## Request path

Browser -> `app/layout.tsx` -> `app/[route]/page.tsx` -> `ExactHtmlFrame` -> `/exact/adrian-swish-website-code.html`

Every App Router page except `/newsletter/vol-13` renders the same iframe so pretty URLs do not 404. The in-page command nav moves a visitor between systems. `/newsletter/vol-13` renders the letter from `content/newsletter/vol-13.md`.

`app/template.tsx` adds JSON-LD for the Next.js document. It does not replace the head tags inside the iframe HTML.

## Stack

- Next.js 16.4.6, React 19.2.4, TypeScript 5, Tailwind 4, pnpm (`package.json`, `pnpm-lock.yaml`)
- Host: Vercel
- Production origin: **https://www.adrianswish.xyz**. On 2026-11-30, `https://adrianswish.xyz` returned HTTP 308 to `https://www.adrianswish.xyz/`.
- Data: none. No Prisma, Drizzle, Postgres, Firestore, Redis
- Env: none required
- Auth: none. Do not add a third-party auth vendor.

## Crawl surface

- `public/llms.txt`
- `app/robots.ts` allows AI crawlers
- `app/sitemap.ts`
- `lib/public-surface.ts` is the route, host, JSON-LD, redirect, and header source
- `components/site/PublicJsonLd.tsx` prints that JSON-LD

Crawlers that do not follow iframes still need `/exact/adrian-swish-website-code.html` for the command-center copy. Open Graph tags live in `app/layout.tsx`.

## Routes

All of these render `ExactHtmlFrame`:

`/` `/about` `/ai-suite` `/contact` `/cookie-notice` `/investments` `/media` `/mixtape-vault` `/newsletter` `/nft-gallery` `/panels` `/philanthropy` `/press` `/privacy-policy` `/projects` `/services` `/shop` `/terms-of-service` `/video-games`

`/newsletter/vol-13` renders the letter. `/valueandcompute` is a temporary redirect to that letter.

Keep the routes. They are the stable URL surface for the rewrite.

## Components

- `components/site/ExactHtmlFrame.tsx`: production renderer
- `components/site/PublicJsonLd.tsx`: JSON-LD for the Next.js document
- `components/site/SiteShell.tsx`: typed command shell, not wired
- `components/site/MediaCard.tsx`: typed media card, not wired

## Assets

- `public/exact/`: served. Production HTML + campaign art
- `public/brand/`: served. Identity mark (CryptoPunk) and share card
- `public/og.jpg`: Open Graph image on this branch
- `public/assets/imported/`: served. Imported stills
- `docs/brand/`: README / docs identity (same CryptoPunk)
- `_incoming/full-site-code/`: not served. Duplicate of `public/exact/`

Pipeline today: Git -> Vercel static. JP2 scans are not browser-safe. Do not delete `_incoming/` in a docs PR.

## Data honesty

Vault, NFT gallery, shop, and games are static HTML sections. Booking is live on KiwiLaunch. Label IQ AI is live at https://app.labeliq.ai. Digital Currensy is live at https://www.digitalcurrensy.com. The U is live at https://www.theubasketballprepacademy.com.

The production HTML forms are not a server endpoint. Read their submit handlers in `public/exact/adrian-swish-website-code.html` before describing a signup or an intake as delivered. This repo has no payment code and no ledger client.

## Later rewrite

Replace `ExactHtmlFrame` per-route with `SiteShell` + section modules. Move large campaign art off git. Do not invent a database for static copy.
