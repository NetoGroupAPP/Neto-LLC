import { useEffect, useRef, useState } from "react";
import { ventures, type VentureId } from "@/data/ventures";

// The overview gets half a step. Each venture then gets a full step,
// including time to read the last one before the section releases.
const steps = ventures.length + 0.5;

export function useJourneyScroll() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<VentureId>();
  const navigate =
    useRef<(id?: VentureId, fromHero?: boolean) => void>(setSelected);

  useEffect(() => {
    const root = section.current!;
    const content = stage.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let top = 0;
    let stride = 0;
    let current = -1;
    let frame = 0;

    const offset = () =>
      top - root.getBoundingClientRect().top - root.clientTop;

    function sync() {
      frame = 0;
      if (!stride) return;
      const stop = Math.max(
        0,
        Math.min(ventures.length, Math.round(offset() / stride)),
      );
      if (current === stop) return;
      current = stop;
      setSelected(ventures[stop - 1]?.id);
    }

    function schedule() {
      if (stride && !frame) frame = requestAnimationFrame(sync);
    }

    function measure() {
      top = parseFloat(getComputedStyle(content).top);
      // Fall back to the manual controls if pinning would hide any content.
      const fits =
        motion.matches && top + content.offsetHeight <= window.innerHeight;
      root.toggleAttribute("data-guided", fits);
      stride = fits ? (root.clientHeight - content.offsetHeight) / steps : 0;
      schedule();
    }

    navigate.current = (id, fromHero = false) => {
      const stop = ventures.findIndex((v) => v.id === id) + 1;
      if (stride) {
        // Move the document to the same stop as the controls. While pinned,
        // only the existing camera flight and text transition are visible.
        window.scrollTo({
          top: window.scrollY - offset() + stop * stride,
          behavior: fromHero ? "smooth" : "instant",
        });
        if (fromHero) return;
        current = stop;
      } else if (fromHero) {
        root.scrollIntoView({
          behavior: motion.matches ? "smooth" : "instant",
        });
      }
      setSelected(id);
    };

    function fromHero(event: Event) {
      const id = (event as CustomEvent<VentureId>).detail;
      if (ventures.some((v) => v.id === id)) navigate.current(id, true);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(content);
    measure();

    // The browser may have followed a fragment before hydration added
    // the scroll distance above its destination.
    const target = document.querySelector(":target");
    if (
      stride &&
      target &&
      !root.contains(target) &&
      root.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING
    ) {
      target.scrollIntoView({ behavior: "instant" });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("neto:select", fromHero);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("neto:select", fromHero);
      motion.removeEventListener("change", measure);
    };
  }, []);

  function select(id?: VentureId) {
    navigate.current(id);
  }

  return { section, stage, selected, select };
}
