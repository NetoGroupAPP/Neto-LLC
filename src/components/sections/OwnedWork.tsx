import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function OwnedWork({ home = false }: { home?: boolean }) {
  return (
    <section className="section owned-work" id="work">
      <div className="container">
        <div className="section-top">
          <SectionHeading label="SELECTED PLATFORMS">
            Out in the world.
            <br />
            <span className="muted-heading">Part of our own.</span>
          </SectionHeading>
          {!home && (
            <p className="section-aside">
              Our products and business websites.
              <br />
              Explore them firsthand.
            </p>
          )}
        </div>
        <a
          className="featured-work"
          href="https://netogroup.ai/"
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
        >
          <div className="work-product-visual">
            <Image
              src="/images/products/app-home.webp"
              alt="Neto Group application home screen in its official smartphone presentation"
              width={516}
              height={1024}
              sizes="(max-width: 700px) 180px, 260px"
            />
          </div>
          <div className="work-project-copy">
            <p className="eyebrow">
              {home ? "Mobile platform" : "OWN PRODUCT / MOBILE PLATFORM"}
            </p>
            <h3>
              {home ? (
                "Neto Group App"
              ) : (
                <>
                  One place.
                  <br />
                  Your next possibilities.
                </>
              )}
            </h3>
            <p>
              Neto Group brings study abroad, travel, visa assistance and test
              booking into one mobile experience.
            </p>
            <span className="inline-link">
              Discover the platform <ArrowUpRight size={18} />
            </span>
          </div>
        </a>
        <div className="owned-sites">
          {[
            {
              name: "Neto Tech",
              image: "neto-tech",
              url: "https://netotech.net/",
              type: "TECHNOLOGY BUSINESS",
              description:
                "A home for our software, web and automation services.",
            },
            {
              name: "Neto Digital",
              image: "neto-digital",
              url: "https://netodigital.co/",
              type: "MARKETING BUSINESS",
              description:
                "Strategy, creative production and digital marketing.",
            },
          ].map((w) => (
            <a
              key={w.name}
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="owned-site"
              data-reveal={home ? undefined : true}
            >
              <div className="site-preview">
                <Image
                  src={`/images/work/${w.image}.webp`}
                  width={1200}
                  height={833}
                  alt={`Actual ${w.name} website homepage`}
                  sizes="(max-width: 700px) 90vw, 52vw"
                />
              </div>
              <div className="site-caption">
                <div>
                  <p className="eyebrow">{w.type}</p>
                  <h3>{w.name}</h3>
                  <p>{w.description}</p>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
