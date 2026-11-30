# Agent instructions

This repository is the public founder site for Adrian Swish, live at https://www.adrianswish.xyz. It is a Next.js shell around one production HTML document. It is not a CMS, not an API, and not a database app. Read `docs/ARCHITECTURE.md` and `README.md` before editing.

On 2026-11-30, `https://adrianswish.xyz` returned HTTP 308 to `https://www.adrianswish.xyz/`. Use the www origin for new canonical URLs.

Before editing, run `gh pr list --state open --json number,title,files` and do not change paths those pull requests already touch. On 2026-11-30 the open pull requests touched `app/layout.tsx`, `public/og/swish-og.jpg`, `public/og/swish-wordmark-source.jpg`, and `public/exact/adrian-swish-website-code.html`.

Do not deploy. Do not run `wrangler deploy`, remote D1, or production Supabase. Do not change Vercel or Cloudflare settings. There is no Stripe code here. If a later change charges money, use integer cents and Stripe test mode only. Never set `STRIPE_LIVE_ENABLED` or `PAYOUT_RAIL_ENABLED`.

No account system lives here. Do not add Better Auth, next-auth, Clerk, Auth0, or any other auth vendor. Sign-in, if it is ever added, is DigitalCurrensy/dci-auth.

Minors' data and Aubrei Smith's data are never public. This repo has no Mac Mini workload. If one is added, it stays on loopback or Tailscale only.

The production HTML forms are not a server endpoint. Read their submit handlers before describing a signup or an intake as delivered. Do not invent a receipt, a concept_id, an event envelope, or an `@aio-geo/cli` audit result. On 2026-11-30, `git ls-remote` to DigitalCurrensy/schema-house, api-house, dci-auth, dci-toolkit, agent-skills, aio-geo-protocol, and compliance-house returned "Repository not found" for this environment. Those contracts stay UNKNOWN until a readable SHA is pinned.

Public crawl files belong at `public/llms.txt`, `app/robots.ts`, `app/sitemap.ts`, and `lib/public-surface.ts`. Do not sell LLM rankings.

<!-- DCI-LAW:BEGIN 2026-11-30 -->
## DCI operating law (pinned 2026-11-30; source of truth: DigitalCurrensy/agent-skills law/DCI-LAW-BLOCK.md)
1. Step 0 first. Confirm `git remote -v` shows DigitalCurrensy/adrian-swish-site, `git status` is clean, and you can open draft PRs. If not, stop and print: BLOCKED AT STEP 0: Not attached to DigitalCurrensy/adrian-swish-site. Never build a standalone preview, mock server, or swapped stack.
2. Two-Track Unicorn Logic. Track 1 shared foundation (the 11 houses, dci-auth, dci-toolkit, dci-agent-mesh, dci-cli-house, dci-brand-research-kit, dci-workflow-engine, dci-layer-engine, schema-house-app, aio-geo-protocol) moves in one lockstep wave with zero skipped repos and every PR verified on main. Track 2 puts 80 percent of effort on paying customers for CLIP OR NOT and HOOK DROP.
3. Sovereign auth. DigitalCurrensy/dci-auth on Cloudflare Workers, D1 and WebCrypto. No Better Auth, next-auth, Clerk, Auth0, or other auth vendor in new code.
4. AIO.GEO. Public surfaces keep /llms.txt, AI-crawler-open robots.txt, sitemap.xml, JSON-LD, canonical and OG tags, and store an `@aio-geo/cli` audit receipt after every material public-page change. We do not sell LLM rankings.
5. S3b on every UI lane. High density, ultra-premium, ultra-3D realistic, original palette with WCAG contrast proof, no near-black plus gold default, no purple AI gradient, no sparse filler. Screenshots at 1440x900 and 375x812, Lighthouse accessibility 95 or more and performance 90 or more, designed empty, loading, error, offline and success states.
6. S0 to S10b. Every build has a Concept Ledger concept_id in dci.manifest.json, passes `dci-check validate` and `dci-check pins --all-houses`, pins houses through the current wave lockfile, ships a Founder Decision Packet, an IP Deposit checklist, and an S10b learned and earned entry. Every real production bug becomes an eval-house regression case.
7. Licenses. MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, OFL-1.1, Zlib only (canonical list: DigitalCurrensy/compliance-house policies/LICENSE-ALLOWLIST.json). Free tools only.
8. Safety. Code work runs in Cursor cloud agents as draft PRs (founder rule 2026-11-30); never the GitHub Copilot coding agent. Never push main, force push, merge, approve your own PR, use admin bypass, deploy, run remote D1 commands, print secrets, publish @dci/*, or touch DigitalCurrensy/logic-cube. Stripe test mode only. Zero em or en dashes. No stubs, placeholders, canned output, or fake data. Integer cents.
9. Full law and the 7-point operating playbook: DigitalCurrensy/agent-skills law/DCI-OPERATING-LAW.md.
<!-- DCI-LAW:END -->
