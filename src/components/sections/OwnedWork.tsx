import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function OwnedWork({
  items,
  home = false,
}: {
  items: Project[];
  home?: boolean;
}) {
  const products = items.filter((p) => p.kind === "product");
  const sites = items.filter((p) => p.kind === "website");
  return (
    <>
      {products.map((p) => {
        const img = p.images[0];
        return (
          <Link
            href={"/work/" + p.slug}
            key={p.id}
            className="featured-work"
            data-reveal
          >
            <div className="work-product-visual">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width:700px) 42vw, 260px"
              />
              {!home &&
                p.images
                  .slice(1, 2)
                  .map((extra) => (
                    <Image
                      key={extra.src}
                      className="work-secondary"
                      src={extra.src}
                      alt={extra.alt}
                      width={extra.width}
                      height={extra.height}
                      sizes="(max-width:700px) 58vw, 420px"
                    />
                  ))}
            </div>
            <div className="work-project-copy">
              <p className="eyebrow">
                {home ? "MOBILE PLATFORM" : "OWN PRODUCT / MOBILE PLATFORM"}
              </p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <span className="inline-link">
                View product <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        );
      })}
      {sites.length > 0 && (
        <div className="owned-sites">
          {sites.map((p) => {
            const img = p.images[0];
            return (
              <Link
                href={"/work/" + p.slug}
                key={p.id}
                className="owned-site"
                data-business={p.business}
                data-reveal={home ? undefined : true}
              >
                <div className="site-preview">
                  <Image
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={img.alt}
                    sizes="(max-width:700px) 90vw, (max-width:1500px) 50vw, 710px"
                  />
                </div>
                <div className="site-caption">
                  <div>
                    <p className="eyebrow">{p.industry.toUpperCase()}</p>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                  </div>
                  <ArrowUpRight size={22} />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
