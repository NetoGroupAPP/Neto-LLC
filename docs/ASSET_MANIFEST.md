# The Intelligent Universe · Asset manifest · 4.2.0

All image paths are relative to `public/images/`. Dimensions are in pixels. File sizes measure the local masters in bytes. Next Image generates responsive versions on demand. Browser transfer measurements are in the [visual review](../artifacts/4.1.4/RESULTS.md).

## Release inventory

[Machine-readable file inventory](../artifacts/4.2.0/assets.json) covers all 37 public assets and their dimensions, formats and byte sizes. No artwork was replaced in 4.2.0. The hero and ecosystem sizes now reflect the contained artwork on mobile. The three venture thumbnails have lower request priority. The retired Digital preview stays available for historical comparison. The source masters remain intact.

## Audit and provenance

The previous social image still showed the astronomical treatment. The six flat capability illustrations, old vector universe, earlier horizon and eight lunar colour and height maps had no remaining runtime consumers after integration. Their files and two obsolete generators were removed. The small orbit and star vectors still provide continuous lighting and depth. Version 4.1.6 adds the Digital mark and replaces its portfolio preview with a capture of the services page. There are no imported 3D models.

- **Studio** artwork was created for this project using OpenAI image generation and encoded with Sharp. See the [full prompts](ART_DIRECTION.md). No stock assets were licensed. Independent rights clearance has not been performed.
- **Scene** artwork is rendered from the studio sources using the project's Three.js geometry and GLSL shaders. Run `node scripts/render-universe.mjs` against a local server on port 3000 or set `RENDER_URL`. The same script frames the original device screenshot for **Product composite**. Rights in that screenshot remain with Neto Group.
- **Project** vectors are existing site artwork. **Official** and **Site capture** files retain the rights of the respective business and any embedded media owners. See the original source links below.
- The browser icon at `src/app/icon.svg` is the existing project orbital mark. The social endpoint composites live type using `src/app/opengraph-image.tsx`.

## Inventory

| Filename | Dimensions | Bytes | Source | Purpose and placement |
| --- | --- | ---: | --- | --- |
| [atmosphere/future-horizon.webp](../public/images/atmosphere/future-horizon.webp) | 1904 × 816 | 27,610 | Studio | Silver-blue rim and silhouette in Vision leading into Contact |
| [atmosphere/orbits.svg](../public/images/atmosphere/orbits.svg) | 1600 × 700 | 658 | Project | Fine orbit paths between homepage sections |
| [atmosphere/shared-vision.webp](../public/images/atmosphere/shared-vision.webp) | 1664 × 936 | 70,664 | Studio | Three converging streams in Company and the About header |
| [atmosphere/stars.svg](../public/images/atmosphere/stars.svg) | 580 × 471 | 812 | Project | Homepage star field and universe backdrop |
| [brand/digital-logo.webp](../public/images/brand/digital-logo.webp) | 725 × 725 | 11,206 | Official | About ecosystem diagram, inverted for the dark background |
| [brand/group-logo.svg](../public/images/brand/group-logo.svg) | 235 × 115 | 8,131 | Official | Venture mark in the About ecosystem diagram |
| [brand/tech-logo.png](../public/images/brand/tech-logo.png) | 720 × 191 | 134,377 | Official | Venture mark in the About ecosystem diagram |
| [capabilities/artificial-intelligence.webp](../public/images/capabilities/artificial-intelligence.webp) | 1280 × 720 | 53,502 | Studio | Home and Ecosystem capabilities · Glass nodes for AI and automation |
| [capabilities/connected-services.webp](../public/images/capabilities/connected-services.webp) | 1280 × 720 | 49,978 | Studio | Home and Ecosystem capabilities · Connected services and Contact header |
| [capabilities/creative-production.webp](../public/images/capabilities/creative-production.webp) | 1280 × 720 | 50,176 | Studio | Home and Ecosystem capabilities · Creative production and Work header |
| [capabilities/digital-growth.webp](../public/images/capabilities/digital-growth.webp) | 1280 × 720 | 48,180 | Studio | Home and Ecosystem capabilities · Rising metallic waves for marketing |
| [capabilities/mobile-products.webp](../public/images/capabilities/mobile-products.webp) | 1280 × 720 | 28,660 | Product composite | Home and Ecosystem capabilities · Mobile products |
| [capabilities/software-engineering.webp](../public/images/capabilities/software-engineering.webp) | 1280 × 720 | 34,442 | Studio | Home and Ecosystem capabilities · Modular titanium for engineering |
| [planets/neto-app-world.webp](../public/images/planets/neto-app-world.webp) | 1200 × 1200 | 175,332 | Studio | Emerald network in hero and ecosystem |
| [planets/neto-core.webp](../public/images/planets/neto-core.webp) | 1200 × 1200 | 239,054 | Studio | Obsidian core in both scenes, 404 and error headers |
| [planets/neto-digital-world.webp](../public/images/planets/neto-digital-world.webp) | 1200 × 1200 | 189,014 | Studio | Liquid violet ribbons in hero and ecosystem |
| [planets/neto-tech-world.webp](../public/images/planets/neto-tech-world.webp) | 1200 × 1200 | 249,404 | Studio | Titanium circuitry in hero and ecosystem |
| [products/app-home.webp](../public/images/products/app-home.webp) | 516 × 1024 | 30,138 | Official | Neto Group App introduction on Home and Products, owned work and product composite |
| [products/app-profile.webp](../public/images/products/app-profile.webp) | 1024 × 896 | 56,598 | Official | Group App profile in the product showcase |
| [products/app-rewards.webp](../public/images/products/app-rewards.webp) | 1024 × 896 | 77,248 | Official | Group App rewards in the product showcase |
| [products/app-study.webp](../public/images/products/app-study.webp) | 1024 × 896 | 70,830 | Official | Group App study in the product showcase |
| [products/app-travel.webp](../public/images/products/app-travel.webp) | 1024 × 655 | 55,738 | Official | Group App travel in the product showcase |
| [products/gallery/study.webp](../public/images/products/gallery/study.webp) | 1600 × 1400 | 123,648 | Official | Products gallery · expanded study view |
| [products/gallery/travel.webp](../public/images/products/gallery/travel.webp) | 2000 × 1280 | 119,346 | Official | Products gallery · expanded travel view |
| [products/gallery/rewards.webp](../public/images/products/gallery/rewards.webp) | 1600 × 1400 | 114,608 | Official | Products gallery · expanded rewards view |
| [products/gallery/profile.webp](../public/images/products/gallery/profile.webp) | 1600 × 1400 | 134,366 | Official | Products gallery · expanded profile view |
| [products/google-play.png](../public/images/products/google-play.png) | 646 × 250 | 4,904 | Official | Google Play download badge on Home and Products |
| [projects/neto-digital-services.webp](../public/images/projects/neto-digital-services.webp) | 1320 × 830 | 59,098 | Site capture | Homepage, work index and Neto Digital profile |
| [projects/neto-digital.webp](../public/images/projects/neto-digital.webp) | 1200 × 833 | 33,338 | Site capture | Historical preview, retired from the portfolio to exclude undated results |
| [projects/neto-tech.webp](../public/images/projects/neto-tech.webp) | 1200 × 833 | 31,346 | Site capture | Homepage, work index and Neto Tech profile |
| [universe/digital-cinematic.webp](../public/images/universe/digital-cinematic.webp) | 1020 × 765 | 150,718 | Scene | Neto Digital still and selector thumbnail |
| [universe/neto-universe.webp](../public/images/universe/neto-universe.webp) | 1600 × 900 | 68,908 | Scene | Complete wide composition in the Ecosystem page header |
| [universe/overview-cinematic.webp](../public/images/universe/overview-cinematic.webp) | 1020 × 767 | 182,798 | Scene | Ecosystem overview still |
| [universe/platform-cinematic.webp](../public/images/universe/platform-cinematic.webp) | 1020 × 765 | 174,380 | Scene | Neto Group App still and selector thumbnail |
| [universe/social-universe.png](../public/images/universe/social-universe.png) | 1200 × 675 | 189,789 | Scene | Embedded source for /opengraph-image (1200 × 630) |
| [universe/technology-cinematic.webp](../public/images/universe/technology-cinematic.webp) | 1020 × 765 | 173,454 | Scene | Neto Tech still and selector thumbnail |
| [universe/universe-cinematic.webp](../public/images/universe/universe-cinematic.webp) | 1530 × 1188 | 136,672 | Scene | Hero still and first paint before WebGL |

## Runtime rendering

The four portraits share a high, cool key light. `src/components/universe/materials.ts` registers each disc against the surface normal and varies the light along the material's channels. These are front-hemisphere maps for the existing controlled camera paths. A freely rotating camera would need full-sphere maps. React Three Fiber shares Next-optimized maps between scenes. The overview remains available before hydration. Nearby non-WebGL stages preload the other states for selection and swiping. Only the hero still receives explicit high priority.

## Official source assets

Source site: https://netogroup.ai/ (public company-owned product website).

| Local file | Exact source |
| --- | --- |
| `images/brand/digital-logo.webp` | https://netodigital.co/assets/neto-logo-DVOKWlFD.png (Sharp WebP conversion) |
| `images/projects/neto-digital-services.webp` | https://netodigital.co/services/digital-marketing-services-nepal (Chromium page capture, Sharp WebP) |
| `images/brand/group-logo.svg` | https://netogroup.ai/wp-content/uploads/2025/05/Neto-Group-White-Logo.svg |
| `images/products/app-home.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Neto-Group-Mobile-App-Home-View-516x1024.webp |
| `images/products/app-study.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Study-Abroad-Showcase-1024x896.webp |
| `images/products/app-travel.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Tour-Travels-Showcase-1024x655.webp |
| `images/products/app-rewards.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Earnings-and-Rewards-Showcase-1024x896.webp |
| `images/products/app-profile.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Profile-Showcase-Neto-Group-1024x896.webp |
| `images/products/gallery/study.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Study-Abroad-Showcase.webp |
| `images/products/gallery/travel.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Tour-Travels-Showcase.webp |
| `images/products/gallery/rewards.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Earnings-and-Rewards-Showcase.webp |
| `images/products/gallery/profile.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Profile-Showcase-Neto-Group.webp |
| `images/products/google-play.png` | https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png |
| `images/brand/tech-logo.png` | https://netotech.net/assets/neto-logo-CD_A8yaz.png |

The 4.1.5 expanded gallery uses the unmodified official WebP masters on demand. Its thumbnails reuse the product stage images. The Google Play badge is the unaltered Google asset and retains Google’s trademark rights. See the [product review](../artifacts/4.1.5/RESULTS.md).

The product images include device frames and sample interface values from the official source. Those values are not presented as corporate performance metrics. These are official marketing screenshots, not a verification of every authenticated app workflow. Confirm they reflect the release you want to market. Each venture logo identifies its own business or product in the About diagram.

Brand assets and screenshots retain their owners' rights. The user's company-site implementation request provides the context for using their own public materials; final brand/media signoff remains a launch requirement. Lucide icons use the package's ISC license. Font distributions include their open font licenses through Next/Google Fonts. Dependency license metadata remains in `node_modules` and the lockfile.

## Verified content / link sources

- https://netotech.net/: technology services and venture identity.
- https://netodigital.co/: marketing, search, paid media, video, podcasts and branding capabilities. Metrics and testimonials were not imported.
- https://netogroup.ai/: education, test preparation, travel, hotels, visas, profiles and referrals/rewards; official product imagery.
- https://play.google.com/store/apps/details?id=com.netogroupnp.app: live listing titled **Neto**, developer URL `https://netogroup.ai`, description covering study abroad, visas, travel, tests and opportunities. Linked on the official platform site and independently fetched from Google Play.

## Still required / intentionally hidden

- Approved **Neto LLC parent logo**. The current `neto.` typographic wordmark is a proposed treatment, not an official logo.
- Final approval of the three venture marks for use together. Original vector versions of the raster marks would allow larger placements.
- Dedicated current app screenshots for test preparation, flights, hotels and visa screens; no fabricated screens substituted. The official travel composite and descriptive service text cover these service groups meanwhile.
- Verified App Store URL. Source website's App Store buttons point to `#`; hidden.
- Owned websites and the Group App appear in the portfolio. Any future client work would need approved source material and substantiated results.
- Executive portraits, biographies, names, role verification and approved LinkedIn URLs. Leadership hidden.
- Parent company registration/address, contact mailbox/phone, social profiles, approved privacy and terms. No invented legal content, generic social homepage links or unverified parent contact details.
