import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Capabilities } from "@/components/sections/Capabilities";
export const metadata = pageMetadata(
  "Our Businesses and Products | Neto LLC",
  "/ecosystem",
  "Explore Neto’s technology ecosystem, from engineering at Neto Tech to marketing at Neto Digital and mobile services in the Neto Group App.",
);
export default function EcosystemPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        art="universe"
        label="EXPLORE OUR WORLDS"
        title="Connected by possibility."
        description="Meet Neto Tech, Neto Digital and the Neto Group App. Three distinct areas of expertise, moving toward one shared vision."
      />
      <Ecosystem />
      <Capabilities />
    </main>
  );
}
