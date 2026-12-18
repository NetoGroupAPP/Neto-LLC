"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { productFeatures, productImageSizes } from "@/data/products";

export function ProductGallery() {
  const previews = useRef<HTMLDivElement>(null);
  const nearby = useInView(previews, { once: true, margin: "320px 0px" });
  const modal = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const screen = index === null ? null : productFeatures[index];
  function step(direction: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + direction + productFeatures.length) %
          productFeatures.length,
    );
  }
  return (
    <section className="container app-gallery" id="app-gallery">
      <h2>Inside the app.</h2>
      <div className="app-previews" ref={previews}>
        {productFeatures.map((f, i) => (
          <a
            href={"/images/products/gallery/" + f.id + ".webp"}
            key={f.id}
            aria-label={"Enlarge " + f.label + " screenshot"}
            aria-haspopup="dialog"
            onClick={(e) => {
              if (
                e.metaKey ||
                e.ctrlKey ||
                e.shiftKey ||
                !modal.current?.showModal
              )
                return;
              e.preventDefault();
              setIndex(i);
              modal.current.showModal();
            }}
          >
            <div className="app-preview">
              {nearby && (
                <Image
                  src={f.image}
                  alt={f.alt}
                  width={1024}
                  height={f.id === "travel" ? 655 : 896}
                  sizes={productImageSizes}
                />
              )}
              <noscript>
                <Image
                  src={f.image}
                  alt={f.alt}
                  width={1024}
                  height={f.id === "travel" ? 655 : 896}
                  sizes="(max-width:700px) 45vw, 310px"
                />
              </noscript>
            </div>
            <span>
              {f.label}
              <Maximize2 size={16} />
            </span>
          </a>
        ))}
      </div>
      <p>Balances and profile details shown in the app screens are examples.</p>
      <dialog
        className="app-viewer"
        ref={modal}
        aria-label="App screenshots"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <button
          className="close-viewer"
          onClick={() => modal.current?.close()}
          aria-label="Close gallery"
        >
          <X />
        </button>
        {screen && (
          <Image
            key={screen.id}
            src={"/images/products/gallery/" + screen.id + ".webp"}
            alt={screen.alt}
            width={screen.id === "travel" ? 2000 : 1600}
            height={screen.id === "travel" ? 1280 : 1400}
            sizes="(max-width:1000px) 98vw, 1000px"
          />
        )}
        <div>
          <button onClick={() => step(-1)} aria-label="Previous screenshot">
            <ArrowLeft />
          </button>
          <span aria-live="polite">{screen?.label}</span>
          <button onClick={() => step(1)} aria-label="Next screenshot">
            <ArrowRight />
          </button>
        </div>
        {screen && (
          <a
            className="original-screen"
            href={"/images/products/gallery/" + screen.id + ".webp"}
            target="_blank"
            rel="noopener noreferrer"
          >
            View full resolution
          </a>
        )}
      </dialog>
    </section>
  );
}
