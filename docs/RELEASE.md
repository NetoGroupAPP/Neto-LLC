# Release requirements

The application runs locally. These are concrete remaining launch requirements, not implemented live integrations.

## Required to enable inquiries

- Resend API key, verified sender domain/address and destination mailbox.
- Upstash Redis URL/token and random IP-hash salt.
- Exact public `SITE_URL`, trusted host/proxy forwarded-IP configuration and a controlled live delivery check.
- Parent privacy review covering contact data, Resend and Upstash processing/retention. Review the existing `/privacy` and `/legal` pages and supply any required terms.

## Required business signoff

- Approve the proposed typographic parent brand, colors and orbital identity or supply official parent artwork.
- Confirm the registered name, jurisdiction, relationships and any public identifiers separately. The site uses the existing Neto LLC brand.
- Confirm the official marketing product screenshots remain current. Dedicated visa/test/flight/hotel screens are still needed for individual screen-level storytelling.
- Confirm ownership/permission for all supplied company media.

## Optional content currently hidden

App Store badge, leadership, client case studies, testimonials, parent phone/email/social links, careers and insights. Google Play is verified and linked. Add only real content with approval. The work route includes three first-party profiles. See the [project review](../artifacts/4.1.6/RESULTS.md) for outstanding approvals.

## Deployment checks

1. Configure a Node-capable Next.js host, production environment variables, DNS and TLS.
2. Set apex/www redirect and canonical host. Restrict staging indexing and protect preview environments.
3. Run production build, lint, types and automated browser tests.
4. Test with JavaScript disabled for primary narrative readability and with WebGL unavailable for HTML planet controls.
5. Verify contact delivery and failure responses on the live domain; verify proxy/IP rate limiting across workers.
6. Remeasure mobile LCP/CLS and real-user INP after CDN deployment. Lighthouse TBT is a lab proxy, not measured INP.
7. Review mobile Safari and physical Android/iOS devices. Chromium automation does not establish cross-browser/device certification.

No deployment, DNS changes or live messages were made during implementation.
