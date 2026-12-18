# The Intelligent Universe · 4.1.4 review

[Open the comparison gallery](index.html) · [Asset dimensions, sizes and sources](../../docs/ASSET_MANIFEST.md) · [Generation prompts](../../docs/ART_DIRECTION.md)

The baseline is the unmodified local production build at `e353e0f`. The new captures use the working tree. The gallery includes 85 pairs and four additional views of the new capability groups. Open any image for its native resolution. All screenshots are Chromium viewport captures. The before and after folders also contain raw [baseline](before/measurements.json) and [final](after/measurements.json) performance samples.

## Measurements

| Viewport | Initial bytes before → after | Bytes after scrolling before → after | Median LCP before → after | CLS |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844 | 641,209 → 478,920 (−25.3%) | 730,624 → 665,450 (−8.9%) | 60 → 60 ms | 0 → 0 |
| 1440 × 900 | 1,103,452 → 1,109,628 (+0.6%) | 1,156,027 → 1,249,292 (+8.1%) | 120 → 100 ms | 0 → 0 |

These local comparisons use the same Chromium harness, a fresh browser context per trial, DPR 1, unthrottled localhost and a production server. Each median uses three runs after one warm-up. Mobile uses the automatic static path and desktop uses WebGL. Initial transfer includes the navigation and resources through 1.1 seconds after page load or desktop scene readiness. The second sample includes the same scripted scroll through the homepage to the footer and network idle. Performance Resource Timing transfer sizes include headers and requests made during the run, including prefetch. The scroll did not exercise every possible manual interaction.

The mobile LCP entry identified the company section. Desktop identified the hero poster. Sample variance and local image caching limit interpretation of the timings. These results cannot predict field Core Web Vitals. Desktop transfers more data after scrolling with the additional studio images. Mobile saves bandwidth by loading full venture posters on approach. The 13 campaign masters total 1,284,924 bytes on disk. Responsive image responses are delivered separately.

## Verification

- Node.js 22.23.5 via NVM. TypeScript, ESLint, production build, formatting checks for changed code and git whitespace checks passed.
- Playwright passed 62 of 62 tests in 35.8 seconds. The development server on port 3000 was left alone. A temporary copy of the test harness used port 3140 for the production server, including matching origin URLs. All assertions were preserved. The runner emitted a Three.js CommonJS deprecation warning.
- On the first pass the 390 px direct fragment test caught a 22 px header jump. Direct ecosystem links now enter at their final position. Seven repeated checks held the header at 90 px through the first scroll. Normal native scrolling keeps the entry animation.
- The suite covers camera motion and interruption, keyboard selection, touch, sticky scrolling, reduced motion, WebGL failure and context loss, content without JavaScript, image dimensions, loading, navigation, accessibility and contact validation. The contact transport is mocked in tests.
- Reviewed 390 × 844, 768 × 1024, 1440 × 900 and 1920 × 1080. WebGL comparisons cover the three larger sizes. The focused WebGL view now fades the edge of the central core out of the Digital composition. A separate reduced-motion check decoded the hero, company, six capabilities and horizon at DPR 3, 2, 1 and 1 respectively. All four had zero horizontal overflow and zero WebGL canvases. The largest requested width for those images was 1920 px.
- No physical-device, cross-browser or live deployment measurements were performed. The project still needs official parent identity signoff. The four surface maps are designed for the existing front-facing camera movements.

## Changed files

The manifest covers the complete image inventory, including the unchanged official source assets. Existing site previews moved from work to projects and the orbit and star vectors moved from story to atmosphere. The gallery and measurements live under `artifacts/4.1.4/`. The following list excludes those review files.

### Updated

- `README.md`
- `docs/ASSET_MANIFEST.md`
- `public/images/universe/digital-cinematic.webp`
- `public/images/universe/overview-cinematic.webp`
- `public/images/universe/platform-cinematic.webp`
- `public/images/universe/social-universe.png`
- `public/images/universe/technology-cinematic.webp`
- `public/images/universe/universe-cinematic.webp`
- `scripts/render-universe.mjs`
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/ecosystem/page.tsx`
- `src/app/error.tsx`
- `src/app/globals.css`
- `src/app/home.css`
- `src/app/not-found.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/products/page.tsx`
- `src/app/work/page.tsx`
- `src/components/sections/About.tsx`
- `src/components/sections/Capabilities.tsx`
- `src/components/sections/OwnedWork.tsx`
- `src/components/sections/Vision.tsx`
- `src/components/sections/ecosystem.css`
- `src/components/ui/DetailIntro.tsx`
- `src/components/universe/Universe.tsx`
- `src/components/universe/UniverseScene.tsx`
- `src/components/universe/materials.ts`

### Added

- `docs/ART_DIRECTION.md`
- `public/images/atmosphere/future-horizon.webp`
- `public/images/atmosphere/orbits.svg`
- `public/images/atmosphere/shared-vision.webp`
- `public/images/atmosphere/stars.svg`
- `public/images/capabilities/artificial-intelligence.webp`
- `public/images/capabilities/connected-services.webp`
- `public/images/capabilities/creative-production.webp`
- `public/images/capabilities/digital-growth.webp`
- `public/images/capabilities/mobile-products.webp`
- `public/images/capabilities/software-engineering.webp`
- `public/images/planets/neto-app-world.webp`
- `public/images/planets/neto-core.webp`
- `public/images/planets/neto-digital-world.webp`
- `public/images/planets/neto-tech-world.webp`
- `public/images/projects/neto-digital.webp`
- `public/images/projects/neto-tech.webp`
- `public/images/universe/neto-universe.webp`
- `tests/assets.spec.ts`

### Removed or relocated

- `public/images/capabilities/artificial-intelligence.svg`
- `public/images/capabilities/connected-services.svg`
- `public/images/capabilities/creative-production.svg`
- `public/images/capabilities/digital-growth.svg`
- `public/images/capabilities/mobile-products.svg`
- `public/images/capabilities/software-engineering.svg`
- `public/images/story/horizon.svg`
- `public/images/story/orbits.svg`
- `public/images/story/stars.svg`
- `public/images/universe/core-color.webp`
- `public/images/universe/core-height.webp`
- `public/images/universe/digital-color.webp`
- `public/images/universe/digital-height.webp`
- `public/images/universe/platform-color.webp`
- `public/images/universe/platform-height.webp`
- `public/images/universe/technology-color.webp`
- `public/images/universe/technology-height.webp`
- `public/images/universe/universe.svg`
- `public/images/work/neto-digital.webp`
- `public/images/work/neto-tech.webp`
- `scripts/generate-art.mjs`
- `scripts/generate-planet-textures.mjs`
