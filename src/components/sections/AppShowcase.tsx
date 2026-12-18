"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  GraduationCap,
  Plane,
  Users,
  UserRound,
} from "lucide-react";
import {
  productFeatures,
  productLinks,
  serviceGroups,
  productImageSizes,
} from "@/data/products";
import { ProductGallery } from "./ProductGallery";
import "./product.css";

const icons = [GraduationCap, Plane, Users, UserRound];
const compactQuery = "(max-width: 700px)";
const external = { target: "_blank", rel: "noopener noreferrer" };

function ProductIntro({ home }: { home: boolean }) {
  const Heading = home ? "h2" : "h1";
  return (
    <div className="container section-top app-intro">
      <div className="app-lead">
        <p className="eyebrow">Neto Group App</p>
        <Heading>
          Your World. <span>Connected.</span>
        </Heading>
        <p>
          Education, travel and opportunities, brought together in one mobile
          experience.
        </p>
        <div className="app-actions">
          <a href="#app-download" className="button">
            Get the app <ArrowDown size={16} />
          </a>
          <a className="inline-link" href="#app-features">
            Explore features <ArrowDown size={15} />
          </a>
        </div>
      </div>
      <div className="app-studio">
        <div className="app-orbits" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="app-handset">
          <Image
            src="/images/products/app-home.webp"
            alt="Neto Group home screen with study abroad, travel and test preparation services"
            width={516}
            height={1024}
            loading={home ? "lazy" : "eager"}
            fetchPriority={home ? "auto" : "high"}
            sizes="(max-width: 700px) 48vw, (max-width: 1000px) 30vw, 340px"
          />
        </div>
      </div>
    </div>
  );
}

// Center direct navigation and scroll tracking on the same visible area,
// excluding both the fixed site header and the feature controls.
function readingLine(stage: HTMLElement) {
  const phone = stage.querySelector<HTMLElement>(".product-stage")!;
  return window.innerHeight - phone.clientHeight / 2;
}

function FeatureStage({ home }: { home: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const feature = productFeatures[active];
  useEffect(() => {
    const stage = root.current!;
    const articles = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-feature]"),
    );
    const compact = matchMedia(compactQuery);
    let frame = 0;
    // Resolve the entire current layout once per frame. A fast scroll can jump
    // over several chapters without intersecting a narrow observer threshold.
    function sync() {
      frame = 0;
      if (compact.matches) return;
      const rect = stage.getBoundingClientRect();
      // A resize can move the entire stage past the reading line. Resolve
      // the boundary now so re-entry never flashes the previous selection.
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        setActive(rect.bottom <= 0 ? articles.length - 1 : 0);
        return;
      }
      const line = readingLine(stage);
      const index = articles.findIndex(
        (el) => el.getBoundingClientRect().bottom > line,
      );
      setActive(index < 0 ? articles.length - 1 : index);
    }
    function schedule() {
      if (!frame && !compact.matches) frame = requestAnimationFrame(sync);
    }
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          approach.disconnect();
        }
      },
      { rootMargin: "420px" },
    );
    approach.observe(stage);
    const layout = new ResizeObserver(schedule);
    layout.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      approach.disconnect();
      layout.disconnect();
    };
  }, []);
  function select(index: number) {
    const stage = root.current!;
    const next = (index + productFeatures.length) % productFeatures.length;
    setNear(true);
    if (!matchMedia(compactQuery).matches) {
      const bounds = stage
        .querySelectorAll("[data-feature]")
        [next].getBoundingClientRect();
      window.scrollTo({
        top:
          window.scrollY + bounds.top + bounds.height / 2 - readingLine(stage),
        behavior: "instant",
      });
    }
    setActive(next);
  }
  return (
    <div
      id="app-features"
      className="container product-journey"
      ref={root}
      style={{ "--product-accent": feature.color } as CSSProperties}
      onTouchStart={(e) => {
        const point = e.touches[0];
        touch.current =
          e.touches.length === 1
            ? { x: point.clientX, y: point.clientY }
            : null;
      }}
      onTouchCancel={() => {
        touch.current = null;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start || !matchMedia(compactQuery).matches) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
          select(active + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="phone-sticky">
        <div className="product-nav" role="group" aria-label="App features">
          {productFeatures.map((f, i) => {
            const Icon = icons[i];
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={i === active}
                aria-controls={"app-" + f.id}
                onClick={() => select(i)}
                onKeyDown={(event) => {
                  const keys: Record<string, number> = {
                    ArrowRight: i + 1,
                    ArrowLeft: i - 1,
                    Home: 0,
                    End: productFeatures.length - 1,
                  };
                  if (!(event.key in keys)) return;
                  event.preventDefault();
                  const index =
                    (keys[event.key] + productFeatures.length) %
                    productFeatures.length;
                  select(index);
                  event.currentTarget
                    .parentElement!.querySelectorAll("button")
                    [index].focus({ preventScroll: true });
                }}
              >
                <Icon size={19} aria-hidden />
                {f.label}
              </button>
            );
          })}
        </div>
        <div className="product-stage" data-active-product={feature.id}>
          {near && (
            <Image
              key={feature.id}
              src={feature.image}
              alt={feature.alt}
              width={1024}
              height={feature.id === "travel" ? 655 : 896}
              sizes={productImageSizes}
            />
          )}
        </div>
      </div>
      <div className="product-features">
        {productFeatures.map((f, i) => (
          <article
            id={"app-" + f.id}
            key={f.id}
            data-feature={i}
            className={"product-feature" + (i === active ? " is-active" : "")}
          >
            <p className="eyebrow">{f.topic}</p>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
            {!home && <p>{f.detail}</p>}
            <noscript>
              <div className="product-proof">
                <Image
                  src={f.image}
                  alt={f.alt}
                  width={1024}
                  height={f.id === "travel" ? 655 : 896}
                  sizes="(max-width:700px) 90vw, 510px"
                />
              </div>
            </noscript>
            <a
              href={productLinks.website + f.link}
              className="inline-link"
              {...external}
            >
              {f.action}
              <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

function ConnectedServices() {
  return (
    <section className="app-services container" id="app-services">
      <p className="eyebrow">Connected services</p>
      <h2>
        From campus search <br />
        to check-in.
      </h2>
      <p>
        Choose a course, get help with your visa and plan your arrival. Neto
        Group brings each service into the same account.
      </p>
      <div className="service-map">
        {serviceGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href]) => (
              <a key={label} href={productLinks.website + href} {...external}>
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function AppShowcase({ home = false }: { home?: boolean }) {
  return (
    <section className="product-section" id="products">
      <ProductIntro home={home} />
      {!home && <h2 className="sr-only">App features</h2>}
      <FeatureStage home={home} />
      {!home && (
        <>
          <ConnectedServices />
          <ProductGallery />
        </>
      )}
      <div className="container product-footnote" id="app-download">
        <div>
          <p className="eyebrow">Available for Android</p>
          {home ? (
            <h3>Take Neto with you.</h3>
          ) : (
            <h2>Get the Neto Group App.</h2>
          )}
        </div>
        <div className="app-download-links">
          <a className="app-badge" href={productLinks.googlePlay} {...external}>
            <Image
              alt="Get it on Google Play"
              width={646}
              height={250}
              src="/images/products/google-play.png"
              unoptimized
            />
          </a>
          {productLinks.appStore && (
            <a href={productLinks.appStore} {...external}>
              Download on the App Store
            </a>
          )}
          <a href={productLinks.website} className="inline-link" {...external}>
            Visit Neto Group <ArrowUpRight size={15} />
          </a>
        </div>
        {home && (
          <Link href="/products" className="inline-link">
            See all services and app screens <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}
