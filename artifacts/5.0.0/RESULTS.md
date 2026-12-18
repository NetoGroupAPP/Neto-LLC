# Neto LLC 5.0.0 release verification

19 December 2026 · Local candidate based on `67b281c` · **NO-GO for official publication**

The compiled application passed local verification. Production inquiry delivery, approvals and operational recovery still need confirmation. The external checks below describe the already deployed site. No code was committed, pushed or deployed. No external service was configured and no live inquiry was sent.

## Implementation and changes

- Confirmed the custom core and three venture materials, WebGL journey, guided native scrolling, homepage transitions and local static fallbacks. The app retains genuine imagery and four chapters covering study, travel, rewards and profile. Five product regression tests passed, including rapid scroll reversal, direct selection and swiping.
- Replaced vague venture descriptions with concrete services. [Neto Tech](https://netotech.net/) covers software, [Neto Digital](https://netodigital.co/) covers marketing and production, and [Neto Group App](https://netogroup.ai/) connects study and travel. The existing three approved profiles remain the complete portfolio. No external case studies, corporate figures, executives or legal ownership claims were added. The UAE and Nepal entities are not identified as one legal entity.
- The contact configuration warning previously came only after submission. The form now checks on approach, announces missing setup and offers three official destinations. Only provider acceptance with a confirmation ID can trigger success. A failed availability lookup leaves the POST handler authoritative.
- The mobile menu and hero planet controls previously depended on scripting while remaining visible without it. A script-free directory link now opens footer navigation. Script-only controls and the form are hidden in that mode. The footer back-to-top control is available at small sizes. Its bounding box cleared other footer links and copy at 18 sampled widths from 320 to 2560.
- Removed unused venture fields and stale contact styles. Moved the retired Digital screenshot out of the public directory. The current portfolio screenshot is unchanged. [36 public assets](assets.json) decoded and had distinct hashes. They total 3,325,787 bytes on disk. The largest master is 249,404 bytes. Provenance and prior art direction are in the [asset manifest](../../docs/ASSET_MANIFEST.md).

## Verification

The existing NVM installation provided Node 22.23.5 and npm 10.9.9. Both the starting revision and the candidate built. Candidate tests used Next 16.5.0 production servers on isolated local ports with no real service credentials.

| Check | Result |
| --- | --- |
| [Production build](build.txt) | Passed, 18 of 18 static outputs generated, no build warnings |
| TypeScript, ESLint, Prettier, Git whitespace | Passed |
| [Full Playwright suite](playwright.txt) | 85 passed, 0 failed, including 6 new tests |
| [Release and portfolio subset](cross-browser.txt) | 36 passed, 0 failed. Twelve tests repeated in each of three engines. The Chromium subset overlaps the full suite. |
| [Chromium 159](chromium.json), [WebKit 27.2](webkit.json), [Firefox 159](firefox.json) | 88 route and viewport checks per engine, 264 total. No detected overflow, text clipping, broken loaded images, page errors or console errors. |
| axe-core | 88 Chromium scans with WCAG A and AA tags through 2.2. Zero reported violations. |
| [Engine interactions](interactions.json) | WebGL hero and journey, keyboard overview, reduced motion, sticky app, gallery, menu, validation and filters passed in all three engines. |
| [Navigation](navigation.json) and [focus checks](extras.json) | Six homepage destinations, hero links, contact CTA, privacy, website information, logo, skip link, reflow and 404 noindex checked. |
| [Dependency audit](audit.txt) | Both npm audit and npm audit --omit=dev returned zero known vulnerabilities. The lockfile only changed the project version. |

The reduced-motion matrix used 320 × 568, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1440 × 900, 1920 × 1080 and 2560 × 1440 on all 11 routes. Separate motion checks exercised WebGL, interruption, context loss and scroll synchronization. Playwright emulation does not establish physical iOS, Android or Safari compatibility. Screen reader review and hands-on zoom testing remain open. Automated results alone cannot establish WCAG conformance.

[Visual gallery](index.html) includes the hero, all venture states, product chapters, portfolio, other homepage sections and internal pages. All 137 images decoded in the offline gallery. Full homepage captures with [desktop](final/1440x900-reduced.jpg) and [mobile](final/390x844-reduced.jpg) reduced motion show a shorter reading flow. The normal-motion [desktop](final/1440x900-full.jpg) and [mobile](final/390x844-full.jpg) full-page captures include the scroll space reserved for sticky scenes. Inspect the individual frames in the gallery for these scenes.

## Performance

[Lighthouse 13.9.0](lighthouse-current.json) ran three times per preset on the local production homepage. Values below are medians. All six runs scored 100 for performance, accessibility, best practices and SEO.

| Preset | LCP | Total blocking time | CLS | Initial transfer |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 1.506 s | 22.5 ms | 0.00019 | 431,042 bytes |
| Desktop | 0.386 s | 0 ms | 0.00186 | 749,285 bytes |

The hero poster was the Lighthouse LCP element. The initial unused JavaScript estimate was about 30 KB mobile and 172 KB desktop. The estimate does not cover later interactions. [Instrumented rendering](rendering.json) saw no indexed draws for either scene at Contact or under simulated hidden visibility. Rendering resumed on visibility restoration. In three separate [mobile lab trials](mobile-lab.json) with 4× CPU throttling and 1.6 Mbps downlink, the largest recorded tap event durations were 40, 40 and 48 ms. These were synthetic interactions. Field INP, real traffic percentiles and deployed candidate performance are unknown.

## Public content and security

[Local route checks](routes.json) found 11 distinct titles and descriptions, one H1 and one consistent Organization per page, valid heading order, canonical and social image URLs on the apex domain, and visible breadcrumbs on the three work detail pages. All 39 discovered local targets and referenced image responses resolved. No missing alt attributes, placeholder hash links or visible em dashes were found. The 404 was noindex.

[Read-only public checks](published.json) found 11 HTTP 200 pages, corresponding canonicals and sitemap agreement. [HTTP](live.txt) redirected to HTTPS with 301. The tested www project URL preserved its path with a 308. Robots, XML and the social image responded. All [14 external links](links.txt) returned 200 following redirects, including [Google Play](https://play.google.com/store/apps/details?id=com.netogroupnp.app). The product homepage linked that Android package. No verified App Store URL was found there. No iOS download button was added.

[Response headers](headers.txt) include HSTS for one day, frame denial, nosniff, referrer and permissions policies. Production CSP excludes unsafe-eval. Inline script and style allowances remain for static Next rendering. Consider a tested nonce or hash strategy in a separate review. The quotas, trusted-origin checks, media type checks, 20,000-byte cap, shared validation, honeypot and timing protections remain. Server errors log a reason and status without contact fields. No tracking service was added.

Unconfigured local contact returned 503. A separate [mock production transport](mock.txt) returned configured, accepted, rate limited and timeout responses with one intercepted email request. The readiness flag checks settings only. It cannot verify live provider access or receipt.

## Files changed

- `package.json`, `package-lock.json`
- `src/app/api/contact/route.ts`, `src/app/contact/page.tsx`, `src/components/sections/Contact.tsx`
- `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/app/globals.css`, `src/app/home.css`, `src/data/ventures.ts`
- `public/images/projects/neto-digital.webp` moved to `docs/previews/neto-digital-archive.webp`
- `tests/release.spec.ts`, `README.md`, `CHANGELOG.md`, `docs/ASSET_MANIFEST.md`, `docs/RELEASE.md`, `docs/VERIFICATION.md`, `artifacts/5.0.0/`

## Manual release gates

1. Confirm [runtime settings](../../README.md#contact-delivery-configuration), an isolated Node origin, forwarded-IP replacement, Redis quota behavior and a controlled delivery with approval. Check inbox receipt and reply-to. The local environment lacks delivery configuration. Production configuration remains unknown.
2. Obtain corporate, privacy and image rights signoff. Keep unapproved legal details and third-party claims unpublished. Complete physical device and assistive technology review.
3. Follow the [release checklist](../../docs/RELEASE.md). The reviewed workflow uses Node 22, npm ci, lint, build and typecheck. SSH pulls the current master tip, rebuilds in place and reloads PM2. It stops on command failure. It does not pin the SSH fingerprint, run browser tests, verify HTTP health or automatically roll back. Confirm the host, exact revision, protected environment backup and known-good recovery revision. Verify [manual recovery](../../docs/DEPLOYMENT.md#operator-checks-and-recovery) and loopback and public health during an authorized release. No SSH, PM2 operation or recovery drill was attempted.
