import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Contact } from "@/components/sections/Contact";
export const metadata = pageMetadata(
  "Start a Conversation | Neto LLC",
  "/contact",
  "Contact Neto LLC about software, marketing, the Neto Group App or an international business partnership. Find the team that fits your inquiry.",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const { interest } = await searchParams;
  const initialInterest =
    typeof interest === "string" &&
    [
      "technology",
      "digital marketing",
      "app",
      "partnership",
      "general",
    ].includes(interest)
      ? interest
      : "";
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        art="connected"
        label="CONTACT NETO LLC"
        title="Who can help?"
        description="Choose Neto Tech for engineering, Neto Digital for marketing or Neto Group for the app. Send partnership proposals and general inquiries to Neto LLC."
      />
      <Contact key={initialInterest} initialInterest={initialInterest} />
    </main>
  );
}
