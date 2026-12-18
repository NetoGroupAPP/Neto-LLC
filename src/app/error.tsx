"use client";
import { IntroArt } from "@/components/ui/DetailIntro";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="detail-page">
      <div className="container detail-intro" data-art="core">
        <IntroArt subject="core" />
        <p className="eyebrow">A MOMENTARY INTERRUPTION</p>
        <h1>Let&apos;s reconnect.</h1>
        <p>Something interrupted this page. You can try loading it again.</p>
        <button
          className="button button-outline"
          onClick={reset}
          style={{ marginTop: 30 }}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
