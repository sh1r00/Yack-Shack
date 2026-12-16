# HANDOFF — Yack-Shack (`Yack-Shack`)

> **Read me first.** This file is the current state of this repository for any agent or human. It supersedes older docs when they disagree; the linked files are the detail.
>
> **HANDOFF FIRST:** If `HANDOFF.md` exists in this repository, read it before reading any other document or starting work. It is the current state of the program; it links the docs that matter and lists what is missing.

- **Branch / HEAD:** `main` @ `857bbfd` (`= origin/main`, working tree clean at handoff write)
- **Live:** <https://yack-shack.pages.dev> (per `AGENTS.md`; not re-probed in this handoff pass)
- **Updated:** 2026-12-16 by Hermes (handoff-only; no product code changed)
- **Purpose of this pass:** Open a new session to give Yack-Shack an **overhaul** using all Shop-Tulu lessons. Do **not** start editing from this file without first running the Readiness Audit.

## 1. Current objective / next action

**Objective:** Overhaul Yack-Shack ("yak fur goods" storefront, currently a spoofed-catalog demo clone of Shop-Tulu) to the quality bar Shop-Tulu reached through T1–T13.

**Next action (one step):** in a new session, run **Readiness Audit v1** (`readiness-audit` skill) on this repo + live `https://yack-shack.pages.dev`; write `docs/yack-shack-audit-<date>.md` + a blocker-first tranche plan, then start T1 truth/compliance (see §8).

## 2. Hard constraints & decisions (read before editing)

1. **It is a DEMO/spoofed catalog today.** `DEMO_MODE=true` (default) makes `plugins/apollo.ts` use a local mock `ApolloLink` backed by `utils/mockCatalog.js`; no Shopify calls. `AGENTS.md`: "Demo data is fabricated — flag anything fake (prices, reviews, stats) via `TODO.md` + the in-app DEMO banner. Do not present it as real."
2. **`ssr: false` is one-way** per `AGENTS.md` — do not try to opt content routes back into SSR piecemeal. A real SEO overhaul requires an explicit decision to migrate rendering (Shop-Tulu chose `ssr: true` + prerender; see §7, Y2).
3. **Do not invent legal/financial/business facts.** Real store policies, company identity, support email, reviews, product photos, prices and inventory need owner confirmation (same rules as Shop-Tulu D1–D3).
4. **Cloudflare Pages is the live host** (`wrangler pages deploy .output/public --project-name yack-shack`), while `README.md`/`DOCUMENTATION.md`/`netlify.toml` still mention Netlify — docs drift is a known lesson (§7, J).
5. **Skills to load:** `readiness-audit`, `handoff-protocol`, `nuxt4-development`, `nuxt4-seo`, `nuxt4-pwa-pitfalls`, `webapp-security-hardening`, `interaction-feedback`, `input-aware-interactions`, `viral-m3-aesthetics`.
6. **Analyze → recommend first; implement only on explicit verb.** Never silently change offers/policies/claims while "cleaning up".

## 3. State of work

### Handoff pass (done)
- Added this `HANDOFF.md` and a **HANDOFF FIRST** pointer in `AGENTS.md`; `check-handoff` reviewed 45 cited paths (see §9).

### Observed on inspection (NOT a full audit — verify before fixing)
- **Stack:** Nuxt 4 (`compatibilityVersion: 4`), Vue 3, **SPA `ssr: false`**, Shopify Storefront API via Apollo, mock Apollo link for demo, Pinia + persistedstate, `@storefront-ui/vue`, Tailwind, PWA.
- **Docs:** `README.md`, `DOCUMENTATION.md`, `TODO.md` are honest that the catalog is spoofed; `TODO.md` flags fabricated products/prices/SVG imagery/reviews/hero stats, hardcoded cart savings (`components/Cart/CartSummary.vue` `savings: 77.50`), placeholder social links, Shop-Tulu icons. `DOCUMENTATION.md` says "Deployment: SSG … Netlify" while `AGENTS.md` deploys to Cloudflare Pages; `netlify.toml` exists.
- **Config red flags (same classes Shop-Tulu fixed):** `nuxt.config.ts` loads Google Fonts from `fonts.googleapis.com`/`fonts.gstatic.com` with preconnect/preload; CSP has `'unsafe-inline'`, `'unsafe-eval'`, `https:` wildcards and `APP_WHITE_LIST`/`WHITE_LIST_WORKBOX`; `xXSSProtection: '1; mode=block'`; `crossOriginResourcePolicy: 'cross-origin'`; `pwa.devOptions.enabled: true`; workbox `maximumFileSizeToCacheInBytes: 10 MB`, `globPatterns` includes `html`, `navigateFallback: '/'` (SPA offline-first — deliberate for SPA, but differs from Shop-Tulu SSG lesson); manifest icons are WebP/SVG mostly (no PNG), `protocol_handlers` present.
- **Analytics:** two client plugins exist — `plugins/analytics.client.ts` (Umami) and `plugins/analytics-beacon.client.ts` (federated beacon to portfolio collector; `nuxt.config.ts` comment records `yack-shack.pages.dev` returned **403** once due to origin allowlist mismatch while siblings returned 204). Verify single sender + origin allowlist before calling analytics done.
- **Server logging:** `plugins/00.logging.server.ts` (winston) still present; `package.json` engines `node >=16.13` vs `nuxt-security@2.6.0` requiring Node ≥24; `.node-version` 3 bytes.
- **Tests:** `tests/pinia.spec.ts` only (Shop-Tulu ended with 13 files / 68 tests incl. a11y, i18n, security-config, efficiency, content-integrity, cart, site-url).
- **Mock/data contract:** `utils/mockCatalog.js` (10 products/6 collections, Shopify GraphQL shape with `__typename`), `plugins/apollo.ts` resolves by operation name; colourway map duplicated in `components/ProductColorSwatches/ProductColorSwatches.vue` (keep in sync per `AGENTS.md`).
- **Assets:** `public/icons/` still Shop-Tulu-derived; `public/images/yak/` generated SVG fur swatches (`scripts/gen-fur-images.mjs`); `public/images/avatar*.webp`, `background.webp`, `backpack.webp`, `headphones.webp`, `sunglasses.webp` still inherited from Shop-Tulu.
- **Not measured here:** live status/headers/sitemap/checkout, build/test result, product data vs live, a11y/contrast/tap targets, bundle size, deps audit. Do not assume — first audit pass measures them.

### Not started
- Full **Readiness Audit v1**, tranche plan, and every overhaul tranche (see §8).

## 4. Open options / decisions (owner must confirm — do not assume)

| # | Decision | Options / trade-offs | Owner | Status |
|---|---|---|---|---|
| Y1 | **What is Yack-Shack?** | (a) Portfolio/demo spoofed-catalog showcase — keep DEMO_MODE, banner the demo, remove/flag fabricated proof, no real commerce claims; vs (b) a real Shopify yak-fur storefront — real products/photos/inventory/policies/checkout/legal identity | owner | open |
| Y2 | **Rendering** | (a) Stay SPA (`ssr:false`, one-way per AGENTS) — accept SEO limits; or (b) migrate to `ssr:true` + prerender like Shop-Tulu (real per-route HTML, canonicals/OG/JSON-LD/sitemap) — larger change | owner | open |
| Y3 | **Demo/real data** | Keep `DEMO_MODE=true` mock link (fix contract + honesty + labels) vs connect real Shopify store (`DEMO_MODE=false` + keys) | owner | open |
| Y4 | **Brand/assets** | Commission real yak-fur photography + yak brand icons/OG vs keep generated SVG fur swatches + current icon set | owner | open |
| Y5 | **i18n** | English-only (remove any i18n claims) vs real en/es/am like Shop-Tulu T13 (routing, switcher, hreflang, localized OG, Amharic font subset) | owner | open |
| Y6 | **Analytics / logging** | One beacon (Shop-Tulu T10) + Umami or single vendor; confirm collector origin allowlist; remove winston file logs | likely decidable | open |
| Y7 | **Domain/deploy** | Keep `yack-shack.pages.dev` vs custom domain + `NUXT_PUBLIC_SITE_URL`; retire Netlify docs/config | owner/DNS | open |
| Y8 | **Policies/contact/socials** | Real shipping/returns/payment/contact/socials vs explicit demo disclaimer | owner | open |

## 5. Missing / unknown docs & data

| Item | Expected path (relative) | Status | Blocker / owner | Next action |
|---|---|---|---|---|
| Yack-Shack audit (this overhaul) | `MISSING: docs/yack-shack-audit-2026-12-16.md` | missing | new session | Run Readiness Audit v1 first |
| Decision record demo-vs-real & SPA-vs-SSR | `MISSING: docs/decision-yack-scope.md` | missing | owner (Y1/Y2/Y3) | record choices before T1 edits |
| Real policies/company/support/socials | `MISSING: docs/policies-confirmation.md` | missing | owner (Y8) | confirm or keep demo disclaimer |
| Real photography/brand asset plan | `MISSING: docs/brand-assets.md` | missing | owner (Y4) | decide photo/icon/OG strategy |
| Shop-Tulu reference lessons | `../Shop-Tulu/HANDOFF.md`, `../Shop-Tulu/docs/shop-tulu-audit-2026-12-16.md`, `../Shop-Tulu/.hermes/plans/2026-12-14_shop-tulu-audit-tranches.md`, `../Shop-Tulu/docs/amharic-review-checklist.md` | exist | — | read as the worked example |
| Shop-Tulu implementation references | `../Shop-Tulu/composables/usePageSeo.ts`, `../Shop-Tulu/components/ContentPage.vue`, `../Shop-Tulu/utils/storefrontLanguage.ts`, `../Shop-Tulu/scripts/generate-og.mjs`, `../Shop-Tulu/tests/` | exist | — | cherry-pick patterns, do not blindly copy SPA→SSR assumptions |
| Existing project docs | `AGENTS.md`, `README.md`, `DOCUMENTATION.md`, `TODO.md` | exist — partially stale (Netlify; engines; old icons noted in TODO) | — | audit will list drift |

## 6. File map (relative paths from repo root)

| Path | Why it matters | Current truth? |
|---|---|---|
| `HANDOFF.md` | This file — current state + Shop-Tulu lessons | yes |
| `AGENTS.md` | Project rules, demo-mode warning, deploy commands + HANDOFF pointer | mostly current (some stale route/engine details) |
| `README.md`, `DOCUMENTATION.md`, `TODO.md` | Product/docs/spoofed-data flags | partially stale (Netlify; see audit) |
| `nuxt.config.ts` | SPA, PWA, security/CSP, runtimeConfig (`DEMO_MODE`, Umami, beacon), Google Fonts | yes — has CSP/font/PWA debt |
| `package.json`, `.node-version` | Scripts/gates/deps; engines drift vs Node 24 requirement | check in audit |
| `utils/mockCatalog.js` | 10 yak products, 6 collections, demo cart, colourway data | demo source of truth |
| `plugins/apollo.ts` | Mock vs real Apollo link (`DEMO_MODE`) | demo/live switch |
| `plugins/analytics.client.ts`, `plugins/analytics-beacon.client.ts` | Umami + beacon — possible duplicate analytics | verify single sender |
| `plugins/00.logging.server.ts` | winston rotating file logs | possible removal candidate |
| `components/Cart/CartSummary.vue` | Hardcoded `savings: 77.50` (TODO flags it) | fabricated value |
| `components/TestimonialsCarousel/TestimonialsCarousel.vue`, `components/HeroCards/HeroCards.vue` | Demo testimonials/hero stats — TODO flags illustrative | demo copy |
| `components/ProductColorSwatches/ProductColorSwatches.vue` | Colourway map duplicated from `utils/mockCatalog.js` | keep in sync |
| `pages/index.vue`, `pages/products/[product].vue`, `pages/collections/[collection].vue`, `pages/searchProducts.vue`, `pages/about.vue`, `pages/contact.vue`, `pages/faqs.vue`, `pages/help.vue`, `pages/privacy.vue`, `pages/returns.vue`, `pages/services.vue`, `pages/terms.vue` | All routes (SPA) | need per-page audit |
| `server/routes/sitemap.xml.ts` | Sitemap — check origin derivation/alternates | audit |
| `scripts/clean-spa-fallbacks.mjs`, `scripts/gen-fur-images.mjs` | Postgenerate SPA fallback cleanup; SVG fur images generator | yes |
| `public/_redirects` | `/* /index.html 200` SPA fallback | yes |
| `public/icons/`, `public/images/yak/` | Icons/fur assets | inherited Shop-Tulu icons |
| `tests/pinia.spec.ts` | Only test file today | thin |
| `netlify.toml` | Stale Netlify config vs CF Pages live | stale |
| `.hermes/` | Hermes/plan storage | check contents |

## 7. Shop-Tulu lessons to apply (the overhaul playbook)

These are the reusable lessons from Shop-Tulu's T1–T13 (live: `https://shop-tulu.pages.dev`). Each row: **Lesson → what Shop-Tulu did → apply to Yack-Shack here**.

### A. Process & ordering
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Audit first, measured 10 axes | `readiness-audit` v1 → `../Shop-Tulu/docs/shop-tulu-audit-2026-12-16.md` (scorecard, IDs, decisions, blocked list) | First action in new session: run readiness-audit and write `docs/yack-shack-audit-<date>.md`; do not edit from handoff alone |
| Blocker-first tranches | T1 truth/compliance → T2 convertibility → T3 SEO → T4 security/gates → T5 i18n → T6 UX/a11y → T7 efficiency → T8 docs → T9 measurement → T10 content → T11 contagion → T12 final | Use same order; Y1–Y3 decisions block T1/T2 |
| One tranche at a time, verified live | Commit+push after each verified change; cache-bust live probes; never advance with an open defect | Same; Yack is CF Pages SPA (wait for deploy, probe with `?cb=`) |
| Never invent claims/legal/financial facts | Removed fake star rating/"Our Clients Are Happy"/fee claims; stopped before legal copy and put `D1–D9` to owner | Yack is explicitly spoofed — mark demo or get real data; remove/flag fabricated proof before polish |

### B. Truth, demo honesty & compliance
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Fabricated proof is a blocker | Removed star rating, "No hidden fees", "Your Lender Is Already Waiting", fake marquee claims | Remove/flag `TestimonialsCarousel` fake reviews, hero stats sheet, hardcoded CartSummary `savings: 77.50`, any invented "10 styles / 8 colourways" claims unless true; keep DEMO banner unambiguous |
| Legal placeholders are blockers | Found `[Add your company here]`, wrong/old domain, malformed email in legal pages; owner copy outstanding | Audit `pages/privacy.vue`, `pages/terms.vue`, `pages/returns.vue`, `pages/contact.vue` for placeholder/old brand/old domain copy; don't invent policy text |
| Price/offer consistency | Loan range/APR/term aligned to one source (disclaimer) | Ensure mockCatalog prices, product page, cart totals and any "savings" are consistent with one source; remove hardcoded savings |
| Privacy/consent matches flow | Privacy policy rewritten to actual data flow | Document demo-mode data (mock cart local only, analytics beacon, Umami) honestly; fix policy to match |

### C. Convertibility & routing
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Every CTA must resolve | Fixed CTA loop where `/form` 200 meta-refresh sent users back to `/`; true 301s via `public/_redirects`; sitemap dropped dead routes | Crawl all links/CTAs on Yack pages (SPA routes); check deep links work via `_redirects`; ensure product/collection links + cart checkout behave in demo (honest "demo checkout" state) |
| One primary action per surface | Collapsed competing captures; removed misleading CTAs | Audit homepage hero/category/product CTAs; in demo mode make add-to-cart/checkout honest and non-deceptive |
| Nav/CTA hygiene | Duplicate "About Us" removed; header CTA pointed to working wizard | Audit Header/Footer/nav links for duplicates/dead links; test search route `pages/searchProducts.vue` (known past bug fixed in DOCUMENTATION) |
| Post-submit next step | Inline success state; no fake lender handoff | Demo checkout/cart: make next state explicit (demo notice, no dead button) |

### D. SEO & discovery
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| SSR/prerender beats SPA for SEO | Switched to `ssr: true` + prerender; real per-route HTML (267 routes) | Y2 decision: staying SPA means only one global title/no per-route SERP; if real commerce, migrate to SSR+prerender. If staying SPA, don't fake SEO claims |
| Per-page SEO layer | `usePageSeo` → unique title/description/canonical/hreflang/OG/Twitter/JSON-LD; client head sync | Add equivalent (if SSR) or at least per-route `useHead` + OG; audit `server/routes/sitemap.xml.ts` for env-derived origin + real pages |
| Env-derived origin, no hardcoded domains | `../Shop-Tulu/composables/useSiteOrigin.ts` / `../Shop-Tulu/config/site.ts`; sitemap canonical/OG use resolved origin; fixed OG cards printing `localhost`/old host | Derive origin from `NUXT_PUBLIC_SITE_URL`/CF env; never hardcode `yack-shack.pages.dev` in sitemap/OG; check `ogHost` in `nuxt.config.ts` (currently `APP_BASE_URL || localhost:3000`) |
| Sitemap/robots/404 | 99 locs/297 alternates; localized 404; robots disallows auth/404; branded 404 | Audit sitemap routes (SPA fallback can make every path 200 — ensure real 404/noindex behaviour); robots |
| JSON-LD/OG/OG cards | Generated per-locale OG cards with `../Shop-Tulu/scripts/generate-og.mjs`; vision-checked Amharic | Generate yak OG cards; remove host footer; vision-check text |

### E. Security & release gates
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Remove Google Fonts, self-host | Removed fonts.googleapis/gstatic entirely; self-hosted DM Sans/DM Mono; CSP tightened | Remove Google Fonts links/preconnect in `nuxt.config.ts`; self-host fonts; drop external font CSP |
| Tighten CSP | Removed `'unsafe-inline'`/`'unsafe-eval'`/`https:` wildcards where possible; hash scripts; fixed `form-action`; single beacon origin allowlist | Start from current loose CSP (`unsafe-inline`, `unsafe-eval`, `https:`, APP_WHITE_LIST/WORKBOX) and remove dead allowances; verify no violations; `xXSSProtection` 1 dropped (deprecated); COOP/CORP/COEP deliberate |
| Header hygiene/dedupe | Deduped duplicate HSTS/referrer/etc in `../Shop-Tulu/scripts/finalize-output.mjs`; `Access-Control-Allow-Origin` detached on `*.pages.dev`; `exportToPresets: false` merged cleanly | Check live CF headers for duplicates/ACAO `*`; dedupe `_headers` output; detach CF ACAO via `! Access-Control-Allow-Origin` in `public/_headers` |
| Release gates must run on actual deploy | Placeholder gate only ran on Netlify `predeploy`, not CF build — fixed by wiring into build/generate + tests; added test/lint | Add placeholder/claims/SEO/a11y gates to `npm run generate`/CI; `check-placeholders` style gate; add tests beyond `tests/pinia.spec.ts`; define `lint` script |
| No devtools/log sinks in prod | `devtools.enabled: true` and winston server logs were removed/flagged | Disable PWA `devOptions`, evaluate `plugins/00.logging.server.ts` (PII/size), spurious deps (`tw-elements`? verify before removing), align Node 24 |
| API/abuse controls | Rate-limited email endpoint; Turnstile/WAF deferred; origin checks | If Yack adds any server endpoint/analytics, verify origin allowlist (`analytics-beacon` 403 lesson) and rate/spam controls |

### F. i18n (only if claimed)
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Don't claim languages you don't have | Docs claimed en/es/am while code had en/zh-CN/ja dummy keys; fixed by real @nuxtjs/i18n v10, prefix_except_default, switcher, hreflang, OG, sitemap, 68 tests + parity/completeness guards | Either stay English-only (remove i18n claims) or apply full T13 recipe; if es/am, add real fonts (Ethiopic subset for Amharic), native review checklist, no `@` in i18n messages, JSON content parity tests |
| Content/data in JSON, not TS strings | Static pages + FAQs moved to `content/pages/{en,es,am}.json` via `../Shop-Tulu/components/ContentPage.vue`; capsule editorial JSON; copy/data separated | Move Yack copy/policies/FAQs to JSON/config; single source for product/collection demo data already `utils/mockCatalog.js` — keep one and remove duplication with `ProductColorSwatches` |
| Storefront `@inContext` | Wired `$language` on reads + cart mutations; verified API accepts ES/AM before publishing translations | If real Shopify + i18n: apply same before claiming catalogue translation |

### G. UX / a11y / design
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Real a11y gates | 44 px targets, focus-visible, single h1/banner, skip link, reduced-motion; `../Shop-Tulu/tests/a11y.spec.ts` | Audit Yack warm-palette contrast, colour-swatch buttons (already `aria-label`/`aria-pressed` per TODO), tap targets, landmarks, single h1; add a11y spec |
| Unified design/content system | Modern M3 + legacy prose pages unified via `../Shop-Tulu/components/ContentPage.vue`; dark mode | Audit Yack's pages/legal consistency; keep M3/zeitgeist design system coherent, fix leftover Shop-Tulu assets/copy |
| Honest placeholders | Removed fake reviews/fee claims; replaced with truthful copy | Replace/flag fake testimonials/hero stats (TODO) before visuals; show demo state clearly |

### H. Efficiency / PWA
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Prune & measure | Removed unused deps (winston/tw-elements etc), self-hosted fonts, 64px grain tile, pre-sized WebP, single beacon, PWA cap 2 MB | Verify unused deps (`tw-elements`, `@nuxt/content`, `better-sqlite3`, `@nuxt/kit`, `node-fetch` etc candidates — audit before removing), `nuxt.config` PWA 10 MB cap + `globPatterns` includes html + `devOptions`; keep SPA fallback deliberate |
| PWA manifest | PNG icons 192/512, `id`, maskable/theme brand, precache discipline | Replace inherited Shop-Tulu WebP/SVG icon set with yak-branded PNG/id/maskable; check 144/168 etc; `pwa.devOptions` off in prod |
| One analytics sender | Consolidated duplicate ga/font/beacon scripts to one `../Shop-Tulu/public/beacon.js` (cookieless, DNT/GPC, path-only) | Yack has Umami + beacon plugins; verify one sender; ensure beacon origin allowlist includes `yack-shack.pages.dev` (403 measured previously); keep privacy disclosure matching |

### I. Testing, verification & docs discipline
| Lesson | Shop-Tulu action | Yack-Shack application |
|---|---|---|
| Live request > build artifact | Curl live with `?cb=`, never claim from `dist/`; catch stale docs/old domains; verify redirects status-first (`curl -I`; don't read 301 body) | Every "live"/sitemap/headers/claim finding needs a live probe; check actual `https://yack-shack.pages.dev` |
| Instrument sanity | Avoid false positives (`PLACEHOLDER` matches `placeholder=`; `5.99%` inside `35.99%`; `grep -c` counts lines not occurrences — use `grep -o | wc -l`), print scanned counts | Re-check surprising counts before reporting; print N scanned |
| Docs parity | T11/T8/T13 rewrote README/AGENTS/DOCUMENTATION to shipped reality; stale Netlify/CMS claims purged | Fix Yack docs: `DOCUMENTATION.md` says Netlify, engines Node≥16 mismatch, old icons; cross-link HANDOFF |
| Stable test gates | 13 files/68 tests incl i18n parity/completeness, a11y, security-config, efficiency, content-integrity, cart, site-url | Grow from `tests/pinia.spec.ts`; add security-config/a11y/content-integrity/site-url tests; wire gates |
| Git/deploy discipline | Explicit-path commits, no `-A`; CF Pages build waits (~2–3 min) + cache-bust verify; no secrets printed | Same; commit docs/code per repo conventions; probe deployment after push |

### J. Technical Nuxt/Cloudflare traps (from Shop-Tulu)
- **Nuxt JSON imports in TS:** need `import data from './x.json' with { type: 'json' }` (Vite/ESM).
- **Prerender trap:** `nuxi generate` may run with `import.meta.dev === true` — guard with `!import.meta.prerender` (affects sitemap/origin logic).
- **No top-level `await` in page setup;** page `onMounted` does not run reliably under prerendered payload/Suspense — use client `watch(..., { immediate: true })`.
- **Pinia SSR payload:** any store hydrated/prerendered on a page must be listed in `SSR_PAYLOAD_STORES` (`plugins/pinia.ts`), else hydration shows loading/empty state.
- **`useSiteOrigin()` inside `computed()` broke build** — hoist to top-level const (lesson from origin refactor).
- **CF Pages `_headers` needs `! Access-Control-Allow-Origin`** to remove CF's `*`; merge/dedupe Nitro output in a finalize step (`../Shop-Tulu/scripts/finalize-output.mjs` pattern).
- **OG card generator must never print build-time host** (printed `localhost:3000` locally), and narrow cards need shorter wrapping for non-Latin scripts; Amharic glyphs rendered via `Ebrima/Nyala/Noto Sans Ethiopic` fallback.
- **Cloudflare Pages edge cache** serves stale HTML; probe with cache-bust + wait for deployment; `wrangler pages dev` unreliable on this Windows host.
- **SPA vs SSG redirects:** Shop-Tulu used `public/_redirects` 301s for removed routes and disabled SW `navigateFallback` for SSG; Yack is SPA (needs `/* /index.html 200` fallback) — don't copy the SSG rule blindly.

## 8. Suggested overhaul tranches (draft — replace/confirm with audit)

Do **not** start until Y1–Y3 decisions are confirmed. Order mirrors Shop-Tulu:
1. **Y-T1 Truth/demo honesty** — decide demo vs real; make demo banner unambiguous; remove/flag fake reviews/testimonials/hero stats/hardcoded savings; policies/contact/company identity owner-confirmed; no invented claims.
2. **Y-T2 Convertibility/routing** — audit all CTAs/links, deep links, search, cart; honest demo checkout path or real Shopify checkout; fix dead/duplicate nav/CTAs; 301s for retired routes.
3. **Y-T3 SEO** — only after Y2: either SSR/prerender + per-page SEO (copy Shop-Tulu `usePageSeo` pattern) or explicitly document SPA SEO limits; env-derived origin, sitemap/robots/OG/JSON-LD/404.
4. **Y-T4 Security & gates** — remove Google Fonts/self-host; tighten CSP; header hygiene/ACAO; drop xXSS/deprecated; disable devtools/log sinks; prune deps; wire placeholder/claims/a11y/i18n gates into CF build; add test/lint.
5. **Y-T5 i18n** — only if claimed/enabled; use Shop-Tulu T13 recipe + native review; otherwise remove claims.
6. **Y-T6 UX/a11y/design** — contrast/tap targets/focus/landmarks/single h1; unify content/legal pages; replace Shop-Tulu icons/copy; dark mode parity.
7. **Y-T7 Efficiency/PWA** — prune unused deps/assets, self-host fonts, optimized images, single beacon, PWA PNG icons/id/maskable/precache; re-measure.
8. **Y-T8 Docs/deploy parity** — rewrite README/DOCUMENTATION/AGENTS/TODO to actual CF Pages/SPA or SSR reality; remove stale Netlify/engine claims; update HANDOFF.
9. **Y-T9 Measurement** — one analytics path verified live (beacon origin allowlist 204), Umami or beacon (not both unless deliberate), conversion events, privacy disclosure.
10. **Y-T10 Content/FAQ/legal consistency** — single JSON source for demo catalogue/policies/FAQ; claims-consistency test; remove duplication colourway map.
11. **Y-T11 Contagion (after compliance)** — shareable artefact/OG/trigger with honest demo/real data; STEPPS ≥4/6.
12. **Watch:** final Readiness Audit and close.

## 9. Verification gates & last results

| Gate | Command | Last result | Date |
|---|---|---|---|
| Tests | `npm run test` | not run in this handoff pass (previous suite unknown) | — |
| Build/generate | `npm run generate` / `npm run build` | not run in this handoff pass | — |
| Handoff checker | `node .../handoff-protocol/scripts/check-handoff.mjs .` | OK — 45 cited paths resolved, pointer present | 2026-12-16 |
| Live probe | `https://yack-shack.pages.dev` | not re-probed in this pass (per AGENTS live) | — |

## 10. Pitfalls / do-not-repeat (Yack-specific)
- **Don't treat demo values as placeholders you can silently change.** `TODO.md` lists them; every fix either makes demo state explicit or uses owner-confirmed real data.
- **Don't blindly copy Shop-Tulu SSG/SSR fixes into an SPA.** `ssr:false` and `navigateFallback: '/'` are deliberate; Y2 decides rendering before SEO/PWA work.
- **Don't duplicate colourway maps:** `utils/mockCatalog.js` + `components/ProductColorSwatches/ProductColorSwatches.vue` must stay in sync.
- **Don't claim analytics works** until beacon origin allowlist includes the current origin (403→204 lesson in `nuxt.config.ts` comment) and duplicate Umami/beacon senders are reconciled.
- **Don't invent policies/contact/reviews/company identity** — ask (Y8/D3).
- **Stale docs are known here:** `DOCUMENTATION.md` says Netlify, `netlify.toml` present, Node engines `>=16.13` vs Node 24 required by `nuxt-security@2.6.0` — verify in audit.
- **HANDOFF protocol:** read this file first; update on every closeout; add pointer to any new agent rule file; run checker; never "see plan".

## 11. Changelog (newest first)

| Date | Commit | Summary |
|---|---|---|
| 2026-12-16 | docs-only (uncommitted/see git log) | Added HANDOFF.md with Shop-Tulu overhaul lessons + AGENTS HANDOFF FIRST pointer |
