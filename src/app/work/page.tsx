import { pageMetadata } from "@/lib/metadata";
import { Portfolio } from "@/components/sections/Portfolio";
import { Partnership } from "@/components/sections/Corporate";
import "./work.css";

export const metadata = pageMetadata(
  "Products, Platforms and Projects | Neto LLC",
  "/work",
  "Explore the Neto Group App, the Neto Tech website and Neto Digital’s marketing platform. See each business’s work and find the right team for a project.",
);
export default function WorkPage() {
  return (
    <main id="main" className="work-page">
      <header className="container work-heading">
        <div>
          <p className="eyebrow">NETO LLC / PORTFOLIO</p>
          <h1>Our work.</h1>
        </div>
        <p>
          Explore the Neto Group App and the business websites for Neto Tech and
          Neto Digital.
        </p>
      </header>
      <Portfolio />
      <Partnership />
    </main>
  );
}
