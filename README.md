# Neto LLC — The Universe

A full Next.js corporate portfolio implementing **Concept A** from the 12-page `Universe_Codex_Master_Brief.pdf`. The workspace was empty at inspection. No existing application or functionality was replaced.

## Run locally

Requires Node.js 22+ (tested on Node 24) and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. To test production mode locally, set `SITE_URL=http://localhost:3000`, run `npm run build`, then `npm start`.

## Implemented

- Complete home narrative: hero, purpose, interactive ecosystem, product journey, six capabilities, project portfolio, vision horizon, contact and footer.
- `/about`, `/ecosystem`, `/products`, `/work`, `/work/[slug]`, `/contact`, custom error and 404 pages. Main navigation follows the connected home journey.
- Space Grotesk / Inter / IBM Plex Mono, locally served through Next Font; brief color tokens, responsive layouts, original orbital identity.
- Shader-based Three.js / React Three Fiber planets, three elliptical orbits, batched stars, pointer parallax, hover, selection and camera movement. Desktop scenes load on proximity; render loops pause offscreen and in background tabs. No remote models or texture dependencies.
- Locally served WebP studio artwork and static renders of the interactive cameras. Mobile, reduced-motion and unavailable WebGL use the static universe. Force it manually with `?visual=static`.
- GSAP/ScrollTrigger reveals and converging streams, loaded after scrolling; Motion venture and product transitions; a short, skippable, once-per-tab intro. Scrolling remains native.
- Sticky desktop product stage changes official product imagery as features enter view. Mobile uses stacked product stories and authentic phone artwork.
- Keyboard tabs (arrows, Home, End), fullscreen mobile menu, focus trap, Escape, scroll locking, skip link, accessible form messages and reduced-motion support.
- Contact route: shared Zod validation, request origin/type/size checks, honeypot, minimum submission time, Redis rate limits, verified Resend delivery response, timeout/error handling, no frontend credentials or fake success.
- Next metadata, canonical URLs, generated social preview/favicon, Organization schema without invented legal identity, sitemap and robots.

## Contact delivery configuration

All environment settings are **server-only**. See `.env.example`.

1. Verify a domain with Resend; configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
2. Provision Upstash Redis and configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Set `SITE_URL` to the exact production origin, without a trailing slash. Set a random `RATE_LIMIT_SALT`.
4. Deploy behind a trusted proxy that overwrites forwarded IP headers. On Vercel, the handler prefers `x-vercel-forwarded-for`. For other hosts, verify/adjust trusted IP extraction in `src/app/api/contact/route.ts`; never expose the Node origin directly to arbitrary clients.
5. Send a real controlled inquiry and confirm receipt, reply-to behavior and spam placement. Recheck the sixth submission receives HTTP 429. This last live-delivery check requires your credentials and was not possible in this workspace.

The production handler fails closed with HTTP 503 if durable rate limiting or email delivery is not configured. Development uses an in-memory rate limiter for local checks only. Redis keys hash IP addresses; contact payloads are not logged or stored by this application. Resend receives the submitted form as a plain-text email. Legal review must cover this processing before launch.

## Content and assets

- `src/data/company.ts`: parent identity and navigation.
- `src/data/ventures.ts`: three ventures, verified links and capabilities.
- `src/data/products.ts`: official product imagery, Google Play link, optional App Store link.
- `src/data/projects.ts` supplies the portfolio, project pages and sitemap. Begin with a draft. Confirm the business, sources, permission and individual image approvals before setting `verified`, `permission` and `status: "published"`. Filters adapt to the published records.
- `src/data/corporate.ts` holds approved leadership profiles and parent results. Each metric needs attribution, a source and a measurement period.
- [Corporate portfolio review](artifacts/4.1.6/RESULTS.md) and [before and after gallery](artifacts/4.1.6/index.html).
- Run `node scripts/render-universe.mjs` with the app running locally to refresh the universe stills, social preview source and mobile product composition. See [art direction](docs/ART_DIRECTION.md) and [asset manifest](docs/ASSET_MANIFEST.md).
- [Asset manifest](docs/ASSET_MANIFEST.md): provenance, verification and replacements.
- [Release checklist](docs/RELEASE.md): outstanding business/configuration decisions.
- [Desktop preview](docs/previews/desktop.png) and [mobile preview](docs/previews/mobile.png).
- [Verification results](docs/VERIFICATION.md): actual build, browser and performance results.

The portfolio currently presents the Neto Group App and the two business websites. Public client mentions alone do not establish permission to republish case studies. Parent legal details and social profiles await confirmation. Review the existing website information and privacy notice before launch.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm run format:check
```

Playwright uses a local production server; run `build` first. Tests include schema/handler behavior with a mocked transport, real HTTP error paths, product transitions, keyboard/menu/planet interaction, 320–2560px overflow checks, WebGL failure, reduced motion, console errors, routes/SEO and axe accessibility scans. Mocked email tests do not establish real provider delivery.

For Lighthouse, install Chrome (or use Playwright's Chromium binary), set `CHROME_PATH` if necessary, start the production server, then run `npx lhci collect`. The checked-in `lighthouserc.json` configures a mobile lab run. Run it separately from browser tests to avoid CPU contention. Final mobile scores were **95 / 100 / 100 / 100** (performance / accessibility / best practices / SEO), with 3.0s LCP and zero CLS; the 2.5s LCP target remains a production optimization item. Reports are generated locally in `.lighthouseci` and `test-results`; do not treat lab scores as field guarantees.

## Deployment

Deploy as a Next.js **Node application**, not a static export, because contact delivery needs `/api/contact`. A managed Next-compatible host or a Node 22+ container can run `npm ci && npm run build`, followed by `npm start` (set `PORT` as needed).

Configure environment variables in the hosting provider, add `netollc.com`, set DNS and TLS, verify `www` redirect behavior, and confirm the exact canonical hostname. Use a separate staging origin and prevent staging indexing at the host. Production CDN compression, cache policy, region and real user traffic affect Core Web Vitals; remeasure on the deployed domain.

Security headers are in `next.config.ts`. The baseline CSP permits inline Next scripts/styles and JavaScript evaluation required by the current WebGL dependency path. A stricter nonce-based policy requires dynamic-rendering tradeoffs; test it with the scene before changing deployment headers. The application has no trackers or cookie banner because no analytics or advertising tools are configured.

The site is built and reviewable locally. **It has not been published or connected to live email/CRM infrastructure.**

## SSH / PM2 CI/CD

The GitHub Actions workflow in `.github/workflows/deploy.yml` validates and tests changes, then deploys master to `~/netollc.com` over SSH. See [deployment setup](docs/DEPLOYMENT.md) for GitHub secrets, server-only environment variables, PM2, Nginx, health checks and rollback. The PM2 app is `netollc-web`, listening on `127.0.0.1:3745` by default.
