import Link from "next/link";
import { IntroArt } from "@/components/ui/DetailIntro";
export default function NotFound() {
  return (
    <main id="main" className="detail-page">
      <div className="container detail-intro" data-art="core">
        <IntroArt subject="core" />
        <p className="eyebrow">404 / OUTSIDE THE ORBIT</p>
        <h1>A little off course.</h1>
        <p>
          That page isn&apos;t part of our universe. Let&apos;s find your way
          back.
        </p>
        <Link
          href="/"
          className="button button-outline"
          style={{ marginTop: 30 }}
        >
          Return to the universe ↗
        </Link>
      </div>
    </main>
  );
}
