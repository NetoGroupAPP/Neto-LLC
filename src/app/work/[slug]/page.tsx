import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects, findProject, businessFor } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { Results } from "@/components/sections/Corporate";
import "../work.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject(params: Props["params"]) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata({ params }: Props) {
  const p = await getProject(params);
  return pageMetadata(
    p.title + " | Work at Neto LLC",
    "/work/" + p.slug,
    p.summary,
  );
}
export default async function ProjectPage({ params }: Props) {
  const p = await getProject(params);
  const business = businessFor(p.business);
  const related = projects
    .filter((item) => item.id !== p.id)
    .sort(
      (a, b) =>
        Number(b.business === p.business) - Number(a.business === p.business),
    )
    .slice(0, 2);
  const interest = {
    technology: "technology",
    digital: "digital%20marketing",
    platform: "app",
  }[p.business];
  const [cover, ...images] = p.images;
  return (
    <main
      id="main"
      className="work-page project-page"
      data-business={p.business}
    >
      <div className="container">
        <nav aria-label="Breadcrumb" className="work-trail">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/work">Our work</Link>
          <span>/</span>
          <span aria-current="page">{p.title}</span>
        </nav>
        <header className="project-heading">
          <div>
            <p className="eyebrow">
              {p.kind === "client"
                ? "CLIENT PROJECT"
                : p.kind === "website"
                  ? "BUSINESS WEBSITE"
                  : "MOBILE PRODUCT"}
            </p>
            <h1>{p.title}</h1>
            <p>{p.summary}</p>
            <dl>
              {p.client && (
                <div>
                  <dt>Client</dt>
                  <dd>{p.client}</dd>
                </div>
              )}
              <div>
                <dt>{p.kind === "client" ? "Delivered by" : "Business"}</dt>
                <dd>
                  {p.business === "platform" ? "Neto Group" : business.name}
                </dd>
              </div>
              <div>
                <dt>Industry</dt>
                <dd>{p.industry}</dd>
              </div>
            </dl>
            <a
              className="inline-link"
              href={business.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {p.business === "platform" ? "Neto Group" : business.name}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="project-visual">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(max-width:760px) 90vw, (max-width:1550px) 52vw, 730px"
              loading="eager"
            />
          </div>
        </header>
        <section className="project-story">
          <div>
            <h2>Project overview</h2>
            <p>{p.overview}</p>
            {images.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width:700px) 86vw, 410px"
              />
            ))}
          </div>
          <div>
            {(
              [
                ["The challenge", p.challenge],
                ["Approach", p.approach],
                ["Solution", p.solution],
              ] as const
            ).map(
              ([title, text]) =>
                text && (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ),
            )}
            {p.deliverables?.length ? (
              <div>
                <h3>
                  {p.kind === "client" ? "Deliverables" : "What you’ll find"}
                </h3>
                <ul>
                  {p.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {p.technologies?.length ? (
              <div>
                <h3>Technology</h3>
                <p>{p.technologies.join(" · ")}</p>
              </div>
            ) : null}
            {p.clientUrl && (
              <a className="inline-link" href={p.clientUrl}>
                Client website <ArrowUpRight size={16} />
              </a>
            )}
            {p.originalCaseUrl && (
              <a className="inline-link" href={p.originalCaseUrl}>
                Original case study <ArrowUpRight size={16} />
              </a>
            )}
            {p.kind === "product" && (
              <Link href="/products" className="inline-link">
                Explore the app <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
        </section>
        <Results items={p.metrics} corporate={false} />
        <div className="work-next">
          {related.length > 0 && (
            <section>
              <h2>Related projects</h2>
              {related.map((r) => (
                <Link key={r.id} href={"/work/" + r.slug}>
                  {r.title}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </section>
          )}
          <Link
            className="button button-primary"
            href={"/contact?interest=" + interest + "#contact"}
          >
            Discuss a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
