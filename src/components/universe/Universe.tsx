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
  const [nearby, setNearby] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const forceStatic =
      new URLSearchParams(window.location.search).get("visual") === "static";
    let timer: ReturnType<typeof setTimeout>;
    // Use the poster alone on small screens and when motion is disabled.
    const desktop = window.matchMedia(
      "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
    );
    let approaching = false;
    function schedule() {
      clearTimeout(timer);
      if (!approaching || document.hidden) return;
      if (!desktop.matches || forceStatic) {
        observer.disconnect();
        approaching = false;
        if (ecosystem) setNearby(true);
        return;
      }
      timer = setTimeout(
        () => {
          approaching = false;
          observer.disconnect();
          try {
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("webgl2");
            if (context) {
              context.getExtension("WEBGL_lose_context")?.loseContext();
              setEnabled(true);
              return;
            }
          } catch {
            // A restricted GPU still has a complete HTML presentation.
          }
          if (ecosystem) setNearby(true);
        },
        ecosystem ? 50 : 900,
      );
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        approaching = entry.isIntersecting;
        schedule();
      },
      { rootMargin: "200px" },
    );
    const update = () => {
      clearTimeout(timer);
      approaching = false;
      observer.disconnect();
      if (!desktop.matches || forceStatic) {
        setEnabled(false);
        setReady(false);
      }
      if (root.current && (ecosystem || (desktop.matches && !forceStatic))) {
        observer.observe(root.current);
      }
    };
    const onVisibility = () => {
      if (approaching) schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);
    update();
    desktop.addEventListener("change", update);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      desktop.removeEventListener("change", update);
      clearTimeout(timer);
      approaching = false;
      observer.disconnect();
    };
  }, [ecosystem]);
  // Keep the overview in the server markup. Warm the close-ups together
  // on approach for swipes, without fetching every poster at first paint.
  const poster = ecosystem && selected ? posters[selected] : overview;
  const stills =
    nearby && !enabled ? [overview, technology, digital, platform] : [overview];
  if (selected && !stills.includes(poster) && !ready) stills.push(poster);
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
          {stills.map((image) => (
            <Image
              key={image.src}
              className={image === poster ? "universe-fallback" : undefined}
              src={image}
              alt=""
              fetchPriority={nearby ? "auto" : "low"}
              sizes="(max-width: 740px) min(83vw, 446px), (max-width: 1100px) 46vw, (max-width: 1550px) 50vw, 810px"
            />
          ))}
        </div>
      ) : (
        <Image
          className="universe-fallback"
          src={hero}
          alt={alt}
          sizes="(max-width: 600px) 85vw, (max-width: 800px) 500px, min(57vw, 880px)"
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
            if (ecosystem) setNearby(true);
            setReady(false);
            setEnabled(false);
          }}
        />
      )}
    </div>
  );
}
