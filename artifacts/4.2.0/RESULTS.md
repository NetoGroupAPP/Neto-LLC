# Neto LLC 4.2.0 · Production quality review

19 December 2026 · Local production build · Baseline `c9110eb` on master

## Release decision

**Ready for staging and business review. Hold the public release of live inquiries.** The local application is stable across the tested workflows. Contact delivery remains disabled without the required services. Production field performance, final media rights, corporate information and the deployment recovery process still need human verification. No deployment, infrastructure change, real mail, commit or push was performed.

[Before and after gallery](index.html) · [Release checklist](../../docs/RELEASE.md) · [Verification instructions](../../docs/VERIFICATION.md)

## Baseline established from the working site

The initial working tree was clean. The last commit changed 473 files. The review compared source, existing tests, prior artifacts and an actual production build. It preserved the architecture, artwork and flows below.

| Phase | Evidence in this checkout |
| --- | --- |
| 4.1.1 | Obsidian core and blue, violet and emerald worlds, shader lighting, orbital geometry and WebP fallbacks. |
| 4.1.2 | Overview plus three interruptible camera states. Native sequential scroll when the stage fits, manual buttons, keyboard, swipe and a no-script directory. |
| 4.1.3 | Shared atmosphere, desktop scroll triggers, connected section transitions, sticky product synchronization and horizon artwork. |
| 4.1.4 | Local campaign masters, venture maps, responsive scene renders, six capabilities, brand marks and original project imagery. |
| 4.1.5 | Four authentic product chapters, gallery, service links and Android download. Separate screenshots for every proposed service were not available. |
| 4.1.6 | Corporate profile, three public first-party profiles, publication checks, editable inquiry interests, canonical metadata and sitemap. Client projects, management and corporate totals remain unpublished. |

Node 22.23.5 from NVM, npm 10.9.9, Next.js 16.5.0 and the existing npm lockfile were used. Initial type checking, ESLint and production build succeeded. The initial production server used port 3140 with temporary test copies changing only the localhost port. All 73 existing tests passed in 37.3 seconds. The baseline mobile lab result missed the performance and LCP targets. The audit reported four moderate development findings, the live headers permitted script evaluation and the server had no configured local delivery path.

## Issues confirmed and corrected

| Finding | Correction and verification |
| --- | --- |
| The Playwright configuration could reuse a development server. | It now requires a free port and starts a production server. The final full suite ran against `next start` on 3000. Other measurements used a separate `next start` on 3140. |
| A focused form could retain a timestamp older than 24 hours. The fallback fabricated five seconds of elapsed time. | The component starts a real clock on mount. Expiration or a backwards clock refreshes it, retains the draft and asks the user to review and retry. The server still rejects stale, future and under-2.5-second submissions. |
| An empty HTTP 200 body represented as an empty JSON object caused a false success and form reset. | The UI requires explicit success, prevents duplicate in-flight submissions and announces validation errors. The API requires a nonempty provider ID. Unconfirmed or malformed responses keep the draft. |
| The limiter SDK can return success with a timeout reason. A missing salt could fall back to a public development constant. | Production refuses both conditions. JSON media checks are exact, streamed and declared sizes are checked, and the server reads the forwarded address overwritten by the project's Nginx examples. The trusted proxy remains necessary. |
| At 320 × 568 the last menu link ended near y=633 and rotating to desktop kept the scroll lock. | Short-height spacing and scrolling keep links reachable. At desktop width the menu closes, focus moves to navigation and the body unlocks. The narrow header action stays on one line. |
| The logo links overrode visible wording, the product route jumped from H1 to H3 and some links were small. | Brand text participates in the accessible name, an accessible chapter heading restores the hierarchy, breadcrumb targets are taller, and the WebKit interest selector now measures about 50 to 53px high instead of 21 to 24px. |
| The production CSP permitted eval. With that removed, Zod's optional probe raised a policy event. | The browser uses Zod's jitless setting. Production omits unsafe-eval, denies objects and sends apex-only HSTS for 86,400 seconds. The final interaction runs showed no script-policy violations in the monitored flows. |
| Initial loads competed with work prefetch, large thumbnails, three preloaded fonts and an unused Motion feature loader. | Adjusted responsive image sizes, request priorities and route prefetch. Only Inter is preloaded. Space Grotesk uses the actual 600 wordmark weight, IBM Plex Mono remains 400. Removed the unused LazyMotion loader and its input listeners. Existing Motion hooks, GSAP and native scrolling remain. |
| A delayed hero load could start after a visitor had already scrolled away. | Viewport and document visibility now cancel pending startup. An outstanding readiness frame is canceled on teardown. Smaller hero satellites use 64 × 48 sphere segments, while the core and camera close-ups retain 112 × 80. |
| Documentation advised committing environment settings. An unconfirmed geographic statement appeared in the hero. | Environment files are ignored except the example, and the deployment documentation uses server-managed settings. The small hero line now identifies the business areas. |

## Performance

Three mobile and three desktop runs on each build used the original Lighthouse 13.6.0 executable with the same Playwright Chromium binary and standard simulated profiles. Values are medians. [Individual results and request sizes](lighthouse.json)

| Homepage metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance | 90 | 92 | 100 | 100 |
| LCP | 3.712 s | 3.406 s | 0.741 s | 0.717 s |
| FCP | 1.058 s | 1.055 s | 0.287 s | 0.287 s |
| Total blocking time | 21.5 ms | 22.5 ms | 0.5 ms | 0 ms |
| CLS | 0 | 0.00019 | 0 | 0.00186 |
| Total transfer, bytes | 514,380 | 430,913 | 1,009,972 | 966,978 |
| Script transfer, bytes | 202,338 | 182,964 | 504,454 | 485,314 |
| Image transfer, bytes | 173,028 | 128,193 | 366,504 | 361,908 |
| Font transfer, bytes | 82,837 | 73,934 | 82,837 | 73,934 |
| Requests | 37 | 31 | 45 | 39 |

Accessibility, best practices and SEO each scored 100 in the paired runs. Initial transfer fell 16.2% on mobile and 4.3% on desktop. The hero poster was the Lighthouse LCP element. The mobile Lighthouse 13.6 model still exceeds 2.5 seconds and scores below 95. Its estimated main-thread work increased from 589 to 686 ms on mobile and fell from 460 to 425 ms on desktop. The one-millisecond mobile blocking-time increase and small CLS increases are reported without claiming a CPU or layout-stability improvement. An inline CSS experiment increased transfer and did not improve mobile LCP. It was discarded.

Lighthouse flags roughly 30 KB of mobile and 147 KB of desktop JavaScript as unused at initial load. This includes deferred interactive functionality on desktop. No Three.js functionality was stripped to raise a lab score. The home page had 588 DOM elements in the 320px reduced-motion scan. There were no duplicate binary assets among the [37 public files](assets.json) totaling 3,359,125 bytes. The largest master is the 249,404-byte Tech map. No video files were present. The historical Digital preview remains in the manifest. No original screenshots, logos or campaign assets were deleted.

The [updated Lighthouse 13.9.0 runs](lighthouse-current.json) scored 100 for all four categories in three runs per profile. Median LCP was 1.507 s mobile and 0.387 s desktop. The separate Lighthouse CI collection also succeeded. Do not credit the version difference to site optimization. The newer desktop trace did not include four delayed texture requests that the older trace recorded. The mobile transfer totals matched, even though the LCP estimates differed. Verify the real site on mobile before treating the target as met.

[Separate browser trace](mobile-lab.json) used Chromium at 390 × 844, DPR 2, 150 ms latency, 1.6 Mbps download and 4× CPU throttling with browser cache disabled. The median observed LCP was 1.312 seconds. The observed candidate was the About section. Menu and venture taps returned to overview with no mobile canvas. Recorded event durations peaked at 48 ms. These samples, blocking time and synthetic Lighthouse metrics do not establish field INP or population-level Web Vitals. Production traffic, CDN and device data remain unverified.

## Rendering and visual review

The retained WebGL scenes use shared R3F texture loading, local material maps, procedural lighting, three orbits, no post-processing pass and a small CSS star field. Renderer cleanup remains with R3F. Shared maps stay cached for reuse. The two canvases can remain mounted after both have appeared. [Chromium draw-call instrumentation](rendering.json) counted indexed draws during 800 ms windows. Only the active stage drew at the tested stops. Both recorded zero while hidden in a simulated visibility change and at Contact. Drawing resumed on visibility restoration. At DPR 2, the hero buffer measured 1231 pixels for 821 CSS pixels, consistent with the 1.5 cap. Context loss restored the poster. No physical GPU memory profiling or long-duration leak certification was performed.

[Full gallery](index.html) includes 87 before and 91 after captures with 178 image dimensions and decodes verified, plus [phone focus](phone.jpg) and [short-screen menu](menu.jpg). Full-height images include the space native sticky stages reserve. Use the sequential captures to inspect their real on-screen composition. The 1440 set also compares WebGL hero, digital close-up and handoff. The mobile baseline used the default app tab, while the final mobile sequence selects each tab.

| Viewport | Before | After |
| --- | --- | --- |
| 390 × 844 | [Homepage](before/390x844-full.jpg) | [Homepage](after/390x844-full.jpg) |
| 768 × 1024 | [Homepage](before/768x1024-full.jpg) | [Homepage](after/768x1024-full.jpg) |
| 1440 × 900 | [Homepage](before/1440x900-full.jpg) | [Homepage](after/1440x900-full.jpg) |
| 1920 × 1080 | [Homepage](before/1920x1080-full.jpg) | [Homepage](after/1920x1080-full.jpg) |

## Verification results

| Check | Outcome |
| --- | --- |
| Next.js production build | Passed without compiler warnings. All 18 generated entries completed, including the three project profiles. Contact and its POST route remain dynamic. |
| TypeScript, ESLint, changed-file Prettier and Git whitespace checks | Passed. Playwright emitted a Three.js CommonJS deprecation warning and a terminal color warning. Neither came from a browser runtime error. |
| Full Playwright suite | 79 passed, 0 failed, 0 skipped in 47.7 s. This includes all original 73, all five app showcase tests and six new tests. |
| Additional portfolio suite | Six cases per engine, 18 passed and 0 failed in 10.8 s. This repeats Chromium coverage. The two final suite runs total 97 passing executions, 79 distinct cases. |
| Routes and screen sizes | 11 published paths × 8 sizes × 3 engines = 264 loads. No final HTTP failures, broken images, missing alt attributes, page overflow, flagged clipped headings or unhandled errors in the matrix. |
| Automated accessibility | 88 Chromium axe scans with WCAG 2 A, AA, 2.1 A, AA and 2.2 AA tags. No violations in the final scanned states. |
| Cross-engine interactions | WebGL hero and journey, motion preference change, rapid product jumps, gallery, menu, invalid form and portfolio controls succeeded in each engine. |

[Chromium 159](chromium.json) · [WebKit 27.2](webkit.json) · [Firefox 159](firefox.json) · [Interaction checks](interactions.json) · [Focus, reflow and 404 checks](extras.json)

The matrix used reduced motion and 320 × 568, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1440 × 900, 1920 × 1080 and 2560 × 1440. Each row records width, height, path and DOM element count. The interaction run began with normal motion and enabled reduced motion for the remainder. The full Chromium suite separately covers normal scrolling, camera interruption, rapid direction changes, resizing, touch input, no JavaScript, unavailable WebGL, actual context loss and static recovery.

The first WebKit harness navigated away during prefetch. Loading settled pages and resetting between viewport sizes removed the aborted requests. The initial Firefox setup could not access a browser profile directory. The current Playwright Firefox ran with an isolated temporary home. A premature image decode in a Firefox probe was repeated after checking the actual source, intrinsic width and load completion. The final run decoded each expected image and reached all controls. Script and contact validation policy events were checked after disabling the Zod probe.

Keyboard checks cover focus visibility, the skip link, mobile Tab wrapping, Escape, arrow keys and focus on invalid fields. The 720 × 450 CSS viewport at DPR 2 was a 200% reflow approximation. It did not reproduce native browser zoom. Physical Safari, Android and iOS, assistive technology, native zoom and a complete WCAG 2.2 AA conformance review remain untested. Only the 404 was explicitly triggered in the error UI. The runtime error boundary was reviewed without deliberately breaking production.

## Security and contact

The initial development-only dependency chain was `@lhci/cli 0.16.1 → chrome-launcher 0.13.4 → rimraf 3.0.2 → glob 7.2.3`. npm assigned moderate severity to all four entries for the same underlying [glob advisory GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g). It concerns absolute ignore patterns under a root or working directory containing braces. Files intended to be ignored could be included. No production dependency or application route used that chain.

The first three findings were inherited. npm offered the pre-1.0 CLI update as a potentially breaking change. Updating only the development CLI to 0.18.0 resolves chrome-launcher 1.2.3 and removes the old rimraf and glob path without forcing a transitive major override. The CLI now needs Node 22.19+ and changes Lighthouse to 13.9.0. The existing collection command, build and tests were run. No Next.js or React upgrade was made. Both `npm audit` and `npm audit --omit=dev` now return zero known vulnerabilities. The original production-only result was also zero. npm marked two pre-existing optional Sharp/WASM packages as extraneous in the local installation. No required dependency was missing.

The local route rejected cross-origin submissions, invalid media, large requests, malformed fields, spam traps and bad timestamps. The development limiter rejected request six. Tests simulated accepted mail, errors, a timeout and a missing provider ID. An isolated production process with intercepted Redis and delivery transports returned 200 for admission, 429 for rejection and 503 on a delayed quota response. Only one simulated mail call occurred. No provider or hosted store was contacted. The [Upstash timeout documentation](https://upstash.com/docs/redis/sdks/ratelimit-ts/features) describes the allow-on-timeout behavior checked by the route. A server with no durable store returns 503. The deployed environment and mailbox were not inspected or exercised.

The public HTTP apex returned 301 to HTTPS, the HTTPS apex returned 200 and HTTPS www returned 308 to the apex. The public response lacked HSTS and still allowed eval at review time. Local production responses now add a conservative one-day [HSTS policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security) without preload or subdomains. A local www path preserved its path in the 308. Frame denial, nosniff, strict-origin-when-cross-origin and camera, microphone and geolocation restrictions remain. Script evaluation is limited to development per [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy). Inline scripts and styles remain allowed for the current static output. Review a nonce or hash design separately. The only raw HTML script is static Organization JSON. Public inquiry values render as text and provider endpoints are fixed.

## SEO, content and operations

[Route evidence](routes.json) records unique titles and descriptions, a single H1, heading order, HTTPS canonical, Open Graph and Twitter URLs, Organization markup, project breadcrumbs, indexability and local image checks. All 11 sitemap pages returned 200. The 39 distinct local destinations resolved, including fragment targets. The social image and robots endpoints responded. An unknown work slug returned 404 and noindex. [All 14 external destinations](links.txt) returned 200 at check time. HTTP checks establish reachability only.

The [Neto Group site](https://netogroup.ai/) linked the [Google Play listing](https://play.google.com/store/apps/details?id=com.netogroupnp.app). No verified App Store URL was found there. The iOS action remains hidden. The content review and scan found no published em dashes, placeholder destinations, unsupported results, invented leadership or new legal claims. The three portfolio records describe the first-party product and websites. The existing [approval requirements](../4.1.6/RESULTS.md) remain open, particularly parent identity, legal relationships, jurisdiction, contact details and final rights signoff.

The GitHub workflow uses Node 22, npm ci, lint, production build and types. Its SSH script uses a fast-forward master pull, builds in place and asks PM2 to reload and save. It relies on the server environment and conditionally selects NVM. It has no browser-test job, pinned remote host fingerprint, explicit SHA comparison, HTTP health gate or automatic rollback. The SSH command stops on failure. A successful reload cannot establish health. The inactive legacy deployment script does not protect this workflow. No workflow, server, DNS or PM2 configuration changed.

Contact failures now log a fixed reason and status without inquiry payloads, raw client addresses or provider responses. Error UI gives a retry and omits exception details. Review PM2 logs and public availability after release. If monitoring is approved later, aggregate endpoint status, response latency, delivery failure reasons and redacted error digests by revision. Measure field p75 LCP, CLS and INP by device class with privacy review. Avoid capturing form data, URLs with personal information or session replay. No analytics, alerting system or external account was created.

## File inventory

The following paths changed from the baseline. The evidence directory contains the report, screenshots, gallery, route checks, audit measurements and browser summaries.

### Updated

- `.gitignore`
- `README.md`
- `docs/ASSET_MANIFEST.md`
- `docs/DEPLOYMENT.md`
- `docs/RELEASE.md`
- `docs/VERIFICATION.md`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `src/app/api/contact/route.ts`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/work/work.css`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/sections/AppShowcase.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/sections/Ecosystem.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/ui/Brand.tsx`
- `src/components/universe/Universe.tsx`
- `src/components/universe/UniverseScene.tsx`
- `src/lib/validation.ts`
- `tests/contact-api.spec.ts`
- `tests/redesign.spec.ts`

### Added

- `src/lib/contactTiming.ts`
- `tests/production.spec.ts`
- `artifacts/4.2.0/`

### Removed

- `src/components/animation/MotionProvider.tsx`
- `src/components/animation/motion-features.ts`
