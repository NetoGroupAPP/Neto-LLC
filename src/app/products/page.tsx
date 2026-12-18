import { pageMetadata } from "@/lib/metadata";
import { AppShowcase } from "@/components/sections/AppShowcase";

export const metadata = pageMetadata(
  "Digital Products | Neto LLC",
  "/products",
  "Explore the Neto Group App for education, test booking and travel. Browse app screens, find services and download Neto for Android.",
);
export default function ProductsPage() {
  return (
    <main id="main" className="app-page">
      <AppShowcase />
    </main>
  );
}
