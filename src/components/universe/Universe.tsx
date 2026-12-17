"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VentureId } from "@/data/ventures";
import hero from "../../../public/images/universe/universe-cinematic.webp";
import overview from "../../../public/images/universe/overview-cinematic.webp";
import technology from "../../../public/images/universe/technology-cinematic.webp";
import digital from "../../../public/images/universe/digital-cinematic.webp";
import platform from "../../../public/images/universe/platform-cinematic.webp";
export const posters = { technology, digital, platform };
const descriptions = {
  technology: "Electric-blue circuits etched into dark titanium",
  digital: "Liquid metal with flowing violet and magenta reflections",
  platform: "Connected points of light in emerald glass",
};
const Scene = dynamic(() => import("./UniverseScene"), { ssr: false });
export function Universe({
  ecosystem = false,
  selected,
  onSelect,
}: {
  ecosystem?: boolean;
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("visual") === "static")
      return;
    let timer: ReturnType<typeof setTimeout>;
    // Use the poster alone on small screens and when motion is disabled.
    const desktop = window.matchMedia(
      "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver(
      ([e]) => {
        if (desktop.matches && e.isIntersecting) {
          timer = setTimeout(
            () => {
              try {
                const canvas = document.createElement("canvas");
                const context = canvas.getContext("webgl2");
                if (context) {
                  context.getExtension("WEBGL_lose_context")?.loseContext();
                  setEnabled(true);
                }
              } catch {}
            },
            ecosystem ? 50 : 900,
          );
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    const update = () => {
      if (desktop.matches && root.current) {
        observer.observe(root.current);
      } else {
        clearTimeout(timer);
        observer.disconnect();
        setEnabled(false);
        setReady(false);
      }
    };
    if (desktop.matches && root.current) observer.observe(root.current);
    desktop.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ecosystem]);
  const poster = ecosystem && selected ? posters[selected] : overview;
  const alt = selected
    ? descriptions[selected]
    : "Three blue, violet and emerald worlds orbit a dark core with illuminated silver rings";
  return (
    <div
      ref={root}
      className={`universe-art ${ecosystem ? "ecosystem-art" : ""} ${ready ? "scene-ready" : ""}`}
    >
      {ecosystem ? (
        <div className="world-posters" role="img" aria-label={alt}>
          {[overview, technology, digital, platform].map((image) => (
            <Image
              key={image.src}
              className={image === poster ? "universe-fallback" : undefined}
              src={image}
              alt=""
              sizes="(max-width: 740px) 100vw, (max-width: 1550px) 55vw, 860px"
            />
          ))}
        </div>
      ) : (
        <Image
          className="universe-fallback"
          src={hero}
          alt={alt}
          sizes="(max-width: 800px) 100vw, min(57vw, 880px)"
          loading="eager"
          fetchPriority="high"
        />
      )}
      {enabled && (
        <Scene
          selected={selected}
          onSelect={onSelect}
          ecosystem={ecosystem}
          onReady={() => setReady(true)}
          onFailure={() => {
            setReady(false);
            setEnabled(false);
          }}
        />
      )}
    </div>
  );
}
