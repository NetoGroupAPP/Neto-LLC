# Neto Group App · 4.1.5

[Open the comparison gallery](index.html) for 24 paired views and six additional screenshots of the services, gallery and enlarged device view. The baseline is the existing local 4.1.4 working tree, including its uncommitted changes. Both versions used production builds in Chromium at 1440 × 900 and 390 × 844. Homepage captures use the existing static-universe flag. All 54 files decoded at the intended dimensions.

## Product evidence

The [official Neto Group site](https://netogroup.ai/) supplies a framed home screen and four feature compositions. These use chartreuse and violet. The [Android listing](https://play.google.com/store/apps/details?id=com.netogroupnp.app) from NetoGroupNP shows a different blue promotional treatment. The site presentation follows the continuous set of genuine Neto Group marketing screens. The phone and UI have not been redrawn. The exact appearance of an installed release and authenticated transactions were not tested.

- [Study abroad](https://netogroup.ai/services/study-abroad/) covers course, country and university exploration, application guidance and documents. The Play listing describes IELTS and PTE bookings, updates and status tracking. The [FAQ](https://netogroup.ai/faqs/) covers test preparation. The public site also mentions education loans. No dedicated loan workflow was confirmed.
- [Flights](https://netogroup.ai/services/flight-booking/), [hotels](https://netogroup.ai/services/hotel-booking/), [tour packages](https://netogroup.ai/services/travel-tour/) and [visa assistance](https://netogroup.ai/services/visa-services/) share the travel chapter. The Play listing describes inquiries, visa submission, document uploads, application tracking and notifications. No individual test, itinerary, hotel checkout or visa interface was available in the official screen set.
- [Referrals](https://netogroup.ai/services/referral-program/) and [rewards](https://netogroup.ai/earnings-rewards/) share the earnings composition. Sample balances are illustrative. The [platform](https://netogroup.ai/about-us/) profile composition shows account details, payments, rewards and offers.
- All 11 [external destinations in the rendered product sections](links.txt) returned HTTP 200 on 18 December 2026. The official Android link resolves to package com.netogroupnp.app. The FAQ mentions an App Store option, but the site's iOS badges have placeholder targets and Apple searches did not identify a matching public listing. The page shows Android only.

## Delivery and testing

The baseline used a narrow IntersectionObserver band for selection. The named app-showcase regression file was absent. Selection now uses a single requestAnimationFrame callback for scroll and resize, aligned with the visible center below both headers. A separate proximity observer defers image requests. A native dialog offers four official larger images on demand. Mobile navigation keeps a stable content area and allows normal vertical scrolling. The no-script view exposes the original screen for each chapter. There is no new WebGL scene or dependency.

Node.js 22.23.5 via NVM. TypeScript, ESLint, production build, changed-code Prettier and git whitespace checks passed. Playwright passed **67/67** in 36.3 seconds. Three additional runs of the five new tests passed **15/15** in 8.9 seconds. A temporary test copy used localhost port 3140 for the server and matching origins to avoid disrupting the existing development server. No changes were made to the repository test configuration. The runner reported an existing Three.js CommonJS deprecation warning.

The mobile test now positions the viewport before measuring swipe drift. Initial runs revealed that a resize could leave the previous selection just outside the stage. Boundary handling was corrected and the header height was factored into direct chapter selection. The final checks covered rapid jumps in both directions, resizing, keyboard access, mobile swiping and vertical scroll, reduced motion, no-script imagery, gallery focus restoration, service links and Android download.

## Image transfer

| Page and viewport | Initial bytes before → after | All chapters before → after |
| --- | ---: | ---: |
| Home 1440 | 116,678 → 17,380 | 134,058 → 165,192 |
| Home 390 | 58,466 → 11,346 | 128,024 → 77,898 |
| Products 1440 | 116,678 → 57,932 | 116,678 → 165,192 |
| Products 390 | 116,678 → 33,710 | 116,678 → 77,898 |

The [baseline](before/images.txt) and [final](after/images.txt) traces count resource transfer sizes for paths under /images/products/ only. They include the Google Play badge and exclude the old header image under /images/capabilities/. Each route used a fresh Chromium context at DPR 1, with the initial sample 650 ms after fonts were ready. The full comparison excludes optional enlargement. Opening the study image added 71,622 bytes on desktop or 35,176 on mobile. Desktop chapter images are delivered at higher widths than before. These are local observations from one capture run per route and size, not field performance or total page weight.

## Changed files

- [AppShowcase.tsx](../../src/components/sections/AppShowcase.tsx), [ProductGallery.tsx](../../src/components/sections/ProductGallery.tsx) and [product.css](../../src/components/sections/product.css)
- [Product data](../../src/data/products.ts) and [Products route](../../src/app/products/page.tsx)
- [Global styles](../../src/app/globals.css) and [homepage styles](../../src/app/home.css) with the former product rules removed
- [New regression tests](../../tests/app-showcase.spec.ts)
- [Asset manifest](../../docs/ASSET_MANIFEST.md), [Google Play badge](../../public/images/products/google-play.png) and the official gallery masters for [study](../../public/images/products/gallery/study.webp), [travel](../../public/images/products/gallery/travel.webp), [referrals](../../public/images/products/gallery/rewards.webp) and [profile](../../public/images/products/gallery/profile.webp)
- This review, image traces, link checks, before and after screenshots and offline gallery under artifacts/4.1.5
