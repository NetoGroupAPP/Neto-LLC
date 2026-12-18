# Production release checklist

See the [5.0.0 evidence](../artifacts/5.0.0/RESULTS.md) for the local release candidate. Repeat these checks for the exact revision being released.

## Before publication

- [ ] Record the approved SHA and a tested previous revision for manual recovery. Confirm Node 22.19+ within the 22 line on the build host and server.
- [ ] Run `npm ci` on a fresh checkout, both npm audits, lint, build, type checking and Playwright. Verify the production build with the local development server stopped.
- [ ] Review [screenshots](../artifacts/5.0.0/index.html), small screens, physical iOS and Android, keyboard, screen reader, zoom, reduced motion and WebGL fallback. Review mobile LCP against the release budget.
- [ ] Obtain signoff on parent branding, venture marks, media permissions, public identity, privacy and website information. Keep unapproved entities, addresses, client work, leadership, statistics and iOS downloads hidden. Reconfirm that product screenshots and store links are current.

## Before accepting inquiries

- [ ] On an authorized candidate server, check that `GET /api/contact?availability` returns only the configuration flag with `Cache-Control: no-store`. Verify a missing setup shows the advisory and three business links before form submission. A configured flag does not test the providers.

- [ ] Verify the exact origin, durable quota store, private salt, sender and recipient using the [server variable list](../README.md#contact-delivery-configuration). Never commit environment files. Keep an independent protected backup.
- [ ] Verify that the origin only accepts trusted proxy traffic and the proxy overwrites forwarded client addresses. Check service outages return errors, including Redis timeout.
- [ ] With authorization, verify a controlled message at the destination, reply address, spam handling and rate limiting. API acceptance alone does not establish receipt.

## At release

- [ ] Review [PM2 deployment and rollback](DEPLOYMENT.md). Verify the fingerprint, deployed SHA, private environment, build result and PM2 process. Check the application through loopback and public HTTPS.
- [ ] Check redirects, certificates, security headers, image and JavaScript responses, sitemap, robots, canonical URLs and social preview on the live domain. Inspect logs for errors without copying sensitive data.
- [ ] Monitor errors and delivery health. Remeasure LCP, CLS and INP with representative traffic if available. If checks fail, recover the recorded known-good revision and repeat the health checks.
