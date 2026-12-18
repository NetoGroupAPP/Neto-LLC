# Neto LLC · The Universe

A Next.js App Router site for Neto LLC, its businesses and the Neto Group App. See the [5.0.0 verification report](artifacts/5.0.0/RESULTS.md), [screenshot gallery](artifacts/5.0.0/index.html), [changelog](CHANGELOG.md) and [production checklist](docs/RELEASE.md).

**5.0.0 is a local release candidate.** Live delivery, legal and media approval, and deployment recovery checks remain open.

## Run locally

Use Node.js 22.19 or later in the Node 22 line. The verified environment uses 22.23.5 and npm 10.9.9. Use the committed npm lockfile. Install dependencies with `npm ci` on a fresh checkout.

```sh
source ~/.nvm/nvm.sh && nvm use 22
node --version
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). For a local production preview stop the development server first, run `npm run build`, then `SITE_URL=http://localhost:3000 npm start`. The application can be reviewed without email or Redis settings. Use an isolated environment with no production credentials for tests.

## Architecture

Next.js 16.5 and React 19 use TypeScript and Tailwind CSS 4. Playwright runs against the compiled Next server.

- Server pages in `src/app` share the root layout, navigation, footer and corporate metadata. The sitemap includes the homepage, About, Ecosystem, Products, Work, approved work profiles, Contact, Privacy and Legal.
- `src/components/universe` contains two proximity-loaded React Three Fiber scenes, optical maps, shaders and a camera controller. They reuse cached textures. Offscreen or hidden scenes use demand rendering. Small screens, reduced motion and WebGL failures use local posters. Use `?visual=static` for visual comparisons.
- `src/components/animation` coordinates desktop GSAP ScrollTrigger lighting with native scrolling. Motion hooks handle reduced motion and gallery visibility. The CSS layout and HTML content survive without animation.
- `useJourneyScroll` maps native scroll to the overview and three ventures when the sticky stage fits. `AppShowcase` uses one scheduled animation frame to resolve the active desktop chapter after fast scrolls. Small screens have swipe and button navigation.
- Inter, Space Grotesk and IBM Plex Mono are served locally through Next Font. The production build requires access to the font source when uncached. Images use Next Image and the project WebP masters.
- The contact route combines shared Zod validation, exact origin and media checks, a 20,000-byte body cap, a honeypot, timing checks, quota enforcement and server-only delivery. Only confirmed provider acceptance returns success.

## Contact delivery configuration

The homepage and contact page check `GET /api/contact?availability` when the form approaches the viewport. The response is an uncached configuration flag. It checks for the production quota and mail settings without calling providers. A true result cannot establish connectivity, origin alignment or inbox delivery. The server validates every POST independently. With scripting off, the page offers business links and the mobile menu links to the footer directory.

All settings below belong on the server. See `.env.example` for names. Keep secrets outside version control.

1. Verify a domain with Resend and configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
2. Provision Upstash Redis and configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Set `SITE_URL` to the exact production origin, without a trailing slash. Set a random `RATE_LIMIT_SALT`.
4. Deploy behind a trusted proxy that overwrites forwarded IP headers. The handler reads the first `X-Forwarded-For` value from the trusted proxy. The Nginx examples overwrite it. Keep the Node origin private.
5. With authorization, send a controlled inquiry and confirm receipt, reply-to behavior and spam placement. Recheck the sixth submission receives HTTP 429. This last live-delivery check requires your credentials and was not possible in this workspace.

Missing durable rate limiting, a missing salt or an unavailable quota decision causes HTTP 503. Delivery credentials are also required. Development uses an in-memory rate limiter for local checks only. Redis keys hash IP addresses. Contact payloads are not logged or stored by this application. Resend receives the submitted form as a plain-text email. Legal review must cover this processing before launch.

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
- [Desktop hero](artifacts/5.0.0/final/1440x900-gl-hero.jpg) and [mobile hero](artifacts/5.0.0/final/390x844-hero.jpg).
- [Verification results](docs/VERIFICATION.md): actual build, browser and performance results.

The portfolio currently presents the Neto Group App and the two business websites. Public client mentions alone do not establish permission to republish case studies. Parent legal details and social profiles await confirmation. Review the existing website information and privacy notice before launch.

## Verify

```sh
npm run lint
npm run build
npm run typecheck
npm audit
npm audit --omit=dev
npx playwright install chromium webkit firefox
npm test
```

Port 3000 must be free. Playwright starts a fresh local production server and refuses to reuse an existing listener. Chromium runs the full suite, including CDP touch simulation and mocked contact tests. To check specific flows in other engines, run `npx playwright test tests/portfolio.spec.ts tests/release.spec.ts --browser=all`. For cross-browser evidence from the release review, see [verification](docs/VERIFICATION.md).

For lab testing start the local production preview separately. Run `npx lhci collect` for the checked-in mobile configuration. For desktop and mobile comparisons use the commands in [verification](docs/VERIFICATION.md). Keep CPU-intensive work separate from Lighthouse.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` checks npm installation, lint, the build and types on Node 22. It deploys master in place through SSH and reloads `netollc-web` using PM2. The process listens on loopback port 3745 by default. The workflow does not run Playwright, automatically check HTTP health or roll back. Review the [deployment guide](docs/DEPLOYMENT.md) and [release checklist](docs/RELEASE.md) before publishing.

Production headers in `next.config.ts` deny framing, object embeds and script evaluation. Inline scripts and styles support the current static Next output. Evaluate a nonce or hash policy separately with the static rendering and cache strategy. The app includes no third-party tracking.
