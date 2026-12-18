"use client";

import { useEffect, useRef } from "react";

// One small repeating star field. The light sources live in document space
// so their edges can cross sections even when scripting is disabled.
export function Atmosphere() {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sky = field.current!;
    const home = sky.parentElement!;
    const desktop = matchMedia(
      "(min-width: 801px) and (prefers-reduced-motion: no-preference)",
    );
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function setup() {
      if (!desktop.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !desktop.matches || cleanup) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const hero = home.querySelector(".hero")!;
        gsap.to(".hero-universe .universe-art", {
          yPercent: 19,
          scale: 0.8,
          opacity: 0.08,
          "--orbit-fade": "100%",
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom 10%",
            scrub: true,
          },
        });

        // A single reversible track dims the sky through the real-world
        // projects, then brings it back above the distant horizon.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: home.querySelector("#products"),
              start: "top bottom",
              endTrigger: home.querySelector("#vision"),
              end: "center center",
              scrub: true,
            },
            defaults: { ease: "none" },
          })
          .to(sky, { opacity: 0.08, duration: 0.17 })
          .to(sky, { opacity: 0.04, duration: 0.61 })
          .to(sky, { opacity: 0.8, duration: 0.22 });

        gsap.to(sky.firstElementChild, {
          y: -90,
          ease: "none",
          scrollTrigger: {
            trigger: home,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
        gsap.fromTo(
          ".horizon",
          { yPercent: 8 },
          {
            yPercent: -3,
            ease: "none",
            scrollTrigger: {
              trigger: home.querySelector("#vision"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }, home);
      cleanup = () => context.revert();
    }
    function update() {
      cleanup?.();
      cleanup = undefined;
      if (desktop.matches)
        void setup().catch(() => {
          /* Static composition stays in place. */
        });
    }
    update();
    desktop.addEventListener("change", update);
    return () => {
      disposed = true;
      desktop.removeEventListener("change", update);
      cleanup?.();
    };
  }, []);
  return (
    <div className="sky" aria-hidden="true" ref={field}>
      <div />
    </div>
  );
}
