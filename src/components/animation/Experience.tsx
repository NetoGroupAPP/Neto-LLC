"use client";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
// Native scrolling stays untouched. Content remains visible without JavaScript.
export function Experience() {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  useEffect(() => {
    if (reduced) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          // Limit the mask to typography. Project imagery already has a
          // scroll-driven reveal and interactive copy must stay unclipped.
          const masked = pathname !== "/" || el.matches(".section-heading");
          animations.push(
            el.animate(
              [
                {
                  transform: masked ? "translateY(20px)" : "translateY(10px)",
                  clipPath: masked ? "inset(0 0 8% 0)" : "none",
                },
                {
                  transform: "translateY(0)",
                  clipPath: masked ? "inset(0)" : "none",
                },
              ],
              {
                duration: masked ? 800 : 440,
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: "none",
              },
            ),
          );
          observer.unobserve(el);
        });
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, [reduced, pathname]);
  return null;
}
