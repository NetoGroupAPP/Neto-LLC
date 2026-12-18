# Neto LLC 4.1.6 · Corporate portfolio review

18 December 2026 · Local production build

[Open the comparison gallery](index.html) · [Page metadata and internal destinations](routes.json) · [External HTTP checks](links.txt) · [Asset provenance](../../docs/ASSET_MANIFEST.md)

## Changes

- About introduces the company, connects the three brands visually, explains how product and marketing decisions fit together and presents the mission, vision, principles and partnership opportunities.
- The homepage links into a filterable portfolio. Each profile has an introduction, authentic imagery, business attribution, a project overview, related profiles and a relevant inquiry link. Client work has its own conditional collection. Duplicate and empty filters stay hidden. Creative production currently returns the same profile as digital marketing.
- Partnership links preselect an editable business partnership inquiry. The contact guide identifies the relevant team for each interest. Form security and delivery code are unchanged.
- Corporate pages have distinct metadata. The Organization record no longer treats the business websites as alternate identities of the parent. Project breadcrumbs, static pages and sitemap entries use the same published records.

## Work included in the local build

| Profile | Evidence and scope |
| --- | --- |
| [Neto Group App](http://localhost:3000/work/neto-group-app) | [Product site](https://netogroup.ai/) and [Google Play listing](https://play.google.com/store/apps/details?id=com.netogroupnp.app). Official mobile screens show the service menu and study search. |
| [Neto Tech website](http://localhost:3000/work/neto-tech) | [Neto Tech](https://netotech.net/) and [company background](https://netotech.net/about). Existing site capture and a summary of its engineering and inquiry pathways. |
| [Neto Digital website](http://localhost:3000/work/neto-digital) | [Neto Digital](https://netodigital.co/), [marketing services](https://netodigital.co/services/digital-marketing-services-nepal) and [gallery](https://netodigital.co/gallery). The new services page capture replaces a preview containing undated statistics. |

The brief and existing first-party portfolio were the basis for including these three profiles. The business credit identifies the brand represented by each website. No development contractor was inferred. First-party classification does not establish legal title. Final brand and media clearance remains with the company. The two new files are a WebP conversion of the official Digital mark (725 × 725, 11,206 bytes) and a Chromium capture encoded as WebP (1320 × 830, 59,098 bytes).

## Material withheld and approval needs

- [Neto Digital](https://netodigital.co/) lists Cake Sewa and SY Consultants with case study headings. It also lists Crystal Builders and Rosebud Educational Foundation among partners and clients. These mentions did not establish permission to reuse media or publish a detailed scope and results on the parent site.
- For Urology & Kidney Hospital, ABC Stationery & Suppliers, Trading Sarathi, WOW Fashion, Ephod House and Ganesh Chalise, the reviewed public material did not establish a publishable case with cleared assets. No client images, results or testimonials were imported.
- The [Neto Tech portfolio](https://netotech.net/portfolio) returned an empty project list during review. Neto HRM also needs a public brief, attribution, imagery and permission.
- The [corporate site](https://netollc.com/), [Neto Tech background](https://netotech.net/about) and [Neto Group terms](https://netogroup.ai/terms-conditions/) did not establish a verified ownership structure. Treat Neto LLC FZ in the UAE and Neto Group Pvt. Ltd. in Nepal separately. Confirm exact entities, registered names, jurisdictions, relationships, publishable registration details and ownership before making legal claims. The current diagram presents the brand relationships in the brief.
- Obtain approved parent artwork, corporate contact details and profiles, parent privacy and website policy review, and any approved leadership biographies, designations, responsibilities, photographs and profile URLs. No parent totals, client outcomes or leadership entries are displayed.

## Adding evidence

Start in `src/data/projects.ts` with a draft. Record the delivering business, the client for commissioned work, approved copy, categories, source references and local images with alt text, dimensions and individual approvals. Keep approval documents outside the website. Set `verified` and `permission` only after review and set `status` to `published` to include the record. Check the generated page and sitemap. Missing optional details are omitted.

Use `src/data/corporate.ts` for leadership and parent results. Each approved metric needs a label, value, attribution, measurement period and public HTTPS source. Parent results require Neto LLC attribution. Verify the source manually. The code checks record completeness and flags, and cannot establish factual accuracy or consent.

## Verification

| Check | Result |
| --- | --- |
| Node.js 22.23.5 via NVM | TypeScript, ESLint and Next.js production build passed. Three project pages were generated statically. |
| Playwright Chromium | 73 passed in 38.8 seconds, including six new tests covering publication rules, filters, routing and metadata, inquiries, structured data and mobile reading without JavaScript. Existing product, Universe and contact checks passed. |
| Production route sweep | All 11 sitemap pages returned HTTP 200 with matching canonicals and one H1. Checked 39 unique internal destinations, fragment targets, rendered image URLs and the social preview endpoint. No errors. |
| Public links | All 14 external destinations in rendered anchors returned HTTP 200 at check time. This checks reachability only. |
| Responsive and accessibility | No horizontal overflow detected across the homepage, About, Work, three profiles and partnership contact at 320, 390, 768, 1440 and 1920 pixels wide. Automated axe scans of the three detail pages reported no violations under the selected WCAG A/AA rules at those widths. |
| Visual record | 52 baseline and 84 updated JPEGs at 390 × 844, 768 × 1024, 1440 × 900 and 1920 × 1080. All 136 dimensions validated and browser decoding checked. Homepage comparisons use static planetary artwork. Additional purpose and inquiry views use reduced motion. |
| Source checks | Prettier passed for changed source and tests. Git whitespace check passed. |

The test run used a local production server on port 3140. Temporary suite and config copies substituted that port for 3000 to preserve the existing development server. Assertions were unchanged. The test runner emitted a Three.js CommonJS deprecation warning. Chromium viewport checks do not cover physical devices or all browsers. No live email delivery, external service configuration, deployment, commit or push was performed.

## Files changed in this iteration

Compared with the working tree at the start of 4.1.6, excluding earlier uncommitted work.

### Updated

- `README.md`
- `docs/ASSET_MANIFEST.md`
- `docs/RELEASE.md`
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/ecosystem/page.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/legal/page.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/products/page.tsx`
- `src/app/sitemap.ts`
- `src/app/work/page.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/sections/About.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/OwnedWork.tsx`
- `src/components/sections/Portfolio.tsx`
- `src/components/sections/Vision.tsx`
- `src/data/company.ts`
- `src/data/projects.ts`

### Added

- `artifacts/4.1.6/`
- `public/images/brand/digital-logo.webp`
- `public/images/projects/neto-digital-services.webp`
- `src/app/about/about.css`
- `src/app/work/[slug]/page.tsx`
- `src/app/work/work.css`
- `src/components/sections/Corporate.tsx`
- `src/components/sections/WorkIndex.tsx`
- `src/components/sections/corporate.css`
- `src/data/corporate.ts`
- `tests/portfolio.spec.ts`

### Removed

- `src/components/sections/WorkGateway.tsx`

