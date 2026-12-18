# Verification

## Current release

[5.0.0 local release verification](../artifacts/5.0.0/RESULTS.md) contains the current measurements, browser and accessibility results, risks and links to the raw summaries. Use the [local instructions](../README.md#verify) to run the build and Playwright. The tests require an unused port 3000 and an environment without service credentials.

For a repeatable Lighthouse comparison, start a production build with `SITE_URL=http://localhost:3140 npm start -- -p 3140`. Use a second terminal for measurements.

```sh
source ~/.nvm/nvm.sh && nvm use 22
export CHROME_PATH="$(node -p "require('playwright').chromium.executablePath()")"
mkdir -p test-results/lighthouse
for i in 1 2 3; do
  npx lighthouse http://localhost:3140/ --chrome-flags="--headless --no-first-run" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="test-results/lighthouse/mobile-$i.json"
  npx lighthouse http://localhost:3140/ --preset=desktop --chrome-flags="--headless --no-first-run" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="test-results/lighthouse/desktop-$i.json"
done
```

The 5.0.0 lab run used Lighthouse 13.9.0. The [archived 4.2.0 comparison](../artifacts/4.2.0/RESULTS.md) used 13.6.0 for the paired runs. Record tool versions, compare medians within a version and run with no competing tests. Lab data cannot establish real-user INP or field percentiles.

## Archived December 4 baseline

Tested locally on 4 December 2026 using Node 24.18, npm 11.16, Next 16.5, and Playwright Chromium 159 against a production build.

## Build and source checks

| Check | Result |
| --- | --- |
| Dependency installation | Complete; locked dependencies |
| `npm run lint` | Passed, no errors/warnings |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; six public content routes, error/404 handling, sitemap/robots/icon/social image, dynamic contact handler |
| `npm run format:check` | Passed |
| `npm audit --omit=dev` | 0 reported production vulnerabilities at test time |
| `npm test` | **33 passed**, final full run 8.4 seconds |

## Browser and handler coverage

- Main narrative and local media; single H1 and canonical metadata.
- Every public detail route, footer/navigation, missing routes and SEO endpoints.
- Planet tabs, arrow keys, Home/End, hero world-to-venture selection, camera scene initialization.
- Fullscreen mobile navigation, focus trapping, Escape, scroll locking and anchor navigation.
- No horizontal page overflow at 320, 390, 768, 1440 and 2560 pixels.
- Reduced motion and static mode; unavailable WebGL and actual WebGL context loss restore the visible fallback.
- Shader initialization without console errors; no observed hydration/page errors in tested flows.
- Product scroll selection changes authentic product imagery.
- Primary server-rendered narrative remains readable with JavaScript disabled.
- Client/shared/server form validation, bot trap, timing checks, missing credentials, sixth-request rate limiting, provider rejection, missing provider confirmation and transport failure.
- Provider acceptance and UI success use **mocked** email transport; no live mail was sent and no actual delivery is claimed.
- Real HTTP tests for cross-origin rejection, unsupported content types, oversized bodies and unavailable production delivery.
- Automated axe WCAG A/AA scans passed on all six public content routes, with no violations in the scanned states. This is not a full manual accessibility certification.

## External destinations

All eight published destination URLs returned HTTP 200 after redirects with a standard browser user agent:

- https://netotech.net/
- https://netodigital.co/
- https://netogroup.ai/
- https://netogroup.ai/services/study-abroad/
- https://netogroup.ai/services/travel-tour/
- https://netogroup.ai/earnings-rewards/
- https://netogroup.ai/about-us/
- https://play.google.com/store/apps/details?id=com.netogroupnp.app

Google Play listing identity was separately checked against its title, description, bundle ID and developer URL. Store availability can vary by region and time.

## Performance

Final mobile Lighthouse scores: **Performance 95, Accessibility 100, Best Practices 100, SEO 100**. LCP **3.0 seconds**, CLS **0**, TBT **14.5 ms** (rounded by Lighthouse to 10 ms), FCP **0.8 seconds**. The brief's LCP target of 2.5 seconds was **not reached** in this throttled local run; production measurement and continued optimization are required.

Exact numeric results are recorded in `LIGHTHOUSE_SUMMARY.json`. HTML/JSON reports are generated locally in `test-results/lighthouse` and `.lighthouseci`. `lhci assert` passed the configured score thresholds.

Optimizations applied: static server content, self-hosted fonts, high-priority hero fallback, deferred desktop-only WebGL, proximity-based product image requests, lazy Motion features and validation code, scroll-triggered GSAP loading, reduced shader/particle cost, capped DPR, paused offscreen/background scenes, and fixed image/layout dimensions.

Lighthouse is a throttled local **lab** test, not production field data. No real-user INP was measurable. Actual hosting, CDN, network, device and user input affect Core Web Vitals. See the summary for LCP, CLS and TBT; the brief's targets are not represented as guarantees. Remeasure the deployed domain, especially mobile LCP and actual INP.

## Remaining verification limits

- Live Resend delivery and distributed Upstash limiting require credentials. Unit coverage used the development limiter and mocked email responses.
- No deployment, DNS, TLS or CDN configuration was performed.
- Physical devices, Safari, Firefox, screen-reader audits and authenticated app workflows were not certified.
- Parent legal/brand signoff, approved case studies, optional leadership and missing product assets are listed in `RELEASE.md` and `ASSET_MANIFEST.md`.
