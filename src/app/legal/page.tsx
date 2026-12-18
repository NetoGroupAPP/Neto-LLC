import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
export const metadata = pageMetadata(
  "Website Information | Neto LLC",
  "/legal",
  "Information about the Neto LLC corporate website, its content and connected services.",
);
export default function LegalPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="WEBSITE INFORMATION"
        title="A little clarity."
        description="Information about this corporate website and the services it introduces."
      />
      <div className="legal-content">
        <article>
          <h2>About this website</h2>
          <p>
            Neto LLC introduces Neto Tech, Neto Digital and the Neto Group App
            on this site. It provides business information and a contact inquiry
            form.
          </p>
          <p>
            This website does not accept bookings, process payments or submit
            visa or education applications. Those activities take place through
            the relevant service.
          </p>
        </article>
        <article>
          <h2>Service information</h2>
          <p>
            Descriptions on this website introduce the capabilities of each
            business. Availability, pricing, scope and delivery arrangements are
            confirmed with the relevant team. A website inquiry is a starting
            point for a conversation.
          </p>
        </article>
        <article>
          <h2>External websites and app stores</h2>
          <p>
            Links open the relevant venture website or official app listing.
            Their service terms and privacy information apply to activity on
            those platforms. An iOS download link is not currently published
            here.
          </p>
        </article>
        <article>
          <h2>Product and project imagery</h2>
          <p>
            The Neto Group application is shown using official product imagery.
            The <Link href="/work">portfolio</Link> identifies the business
            behind each platform. A business website profile describes the site
            and its services. It does not credit a development contractor.
          </p>
        </article>
        <article>
          <h2>Get in touch</h2>
          <p>
            For business inquiries or questions about website content, visit{" "}
            <Link href="/contact">our contact page</Link>. Read our{" "}
            <Link href="/privacy">website privacy notice</Link> before sharing
            personal information.
          </p>
        </article>
      </div>
    </main>
  );
}
