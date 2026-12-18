"use client";
import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  GraduationCap,
  Plane,
  Users,
  UserRound,
} from "lucide-react";
import { productFeatures, productLinks } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
const icons = [GraduationCap, Plane, Users, UserRound];
export function AppShowcase({ home = false }: { home?: boolean }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // A narrow band at reading height picks the same feature in both
    // directions, even when two articles are visible together.
    const features =
      root.current!.querySelectorAll<HTMLElement>("[data-feature]");
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const center = Math.round(window.innerHeight * 0.54);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting)
              setActive(Number((entry.target as HTMLElement).dataset.feature));
          }
        },
        {
          rootMargin: `-${center}px 0px -${window.innerHeight - center - 1}px 0px`,
        },
      );
      features.forEach((el) => observer.observe(el));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);
  return (
    <section className="section product-section" id="products">
      <div className="container">
        <div className="section-top">
          <SectionHeading label="THE NETO GROUP APP">
            Your next chapter.
            <br />
            <span className="muted-heading">In your hands.</span>
          </SectionHeading>
          <a
            className="inline-link"
            href={productLinks.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Meet Neto Group <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="product-intro">
          Study abroad. Plan a trip. Manage your next step. Explore the real
          Neto Group experience, built around the way you move.
        </p>
        <div className="product-journey" ref={root}>
          <div
            className="phone-sticky"
            style={
              {
                "--product-accent": productFeatures[active].color,
              } as React.CSSProperties
            }
          >
            <div className="product-frames">
              {productFeatures.map((feature, i) => (
                <m.div
                  key={feature.id}
                  className={active === i ? "product-stage" : undefined}
                  data-active-product={active === i ? feature.id : undefined}
                  aria-hidden={active !== i}
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    width={1024}
                    height={feature.id === "travel" ? 655 : 896}
                    sizes="(max-width: 800px) 45vw, (min-width: 1600px) 760px, 620px"
                  />
                </m.div>
              ))}
            </div>
            {!home && (
              <div className="product-phone-caption">
                <span className="status-dot" />
                <span>EDUCATION. TRAVEL. OPPORTUNITY.</span>
              </div>
            )}
          </div>
          <div className="product-features">
            {productFeatures.map((f, i) => {
              const Icon = icons[i];
              return (
                <article
                  key={f.id}
                  className={`product-feature ${active === i ? "is-active" : ""}`}
                  data-feature={i}
                  style={{ "--product-accent": f.color } as React.CSSProperties}
                >
                  {!home && (
                    <div className="feature-number">
                      <span>0{i + 1} / 04</span>
                      <Icon size={19} />
                    </div>
                  )}
                  <p className="eyebrow">
                    {home && <Icon size={18} aria-hidden />}
                    {f.label}
                  </p>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                  <div className="product-proof">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      width={1024}
                      height={f.id === "travel" ? 655 : 896}
                      sizes="(max-width: 700px) 90vw, 460px"
                    />
                  </div>
                  <a
                    className="inline-link"
                    href={`${productLinks.website}${f.id === "study" ? "services/study-abroad/" : f.id === "travel" ? "services/travel-tour/" : f.id === "rewards" ? "earnings-rewards/" : "about-us/"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore{" "}
                    {f.id === "profile"
                      ? "the platform"
                      : f.id === "rewards"
                        ? "referrals & rewards"
                        : f.id === "travel"
                          ? "travel services"
                          : "study abroad"}{" "}
                    <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
        <div className="product-footnote">
          <p>Available for Android.</p>
          <a
            className="button button-outline"
            href={productLinks.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the Neto Group App <ArrowUpRight size={16} />
          </a>
          {productLinks.googlePlay && (
            <a
              className="inline-link"
              href={productLinks.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play <ArrowUpRight size={16} />
            </a>
          )}
          {productLinks.appStore && (
            <a href={productLinks.appStore}>Download on the App Store</a>
          )}
        </div>
      </div>
    </section>
  );
}
