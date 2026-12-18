"use client";
import Image from "next/image";
import { OwnedWork } from "./OwnedWork";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function Portfolio({ home = false }: { home?: boolean }) {
  const [filter, setFilter] = useState<string>("All");
  const approved = projects.filter((p) => p.approved);
  if (!approved.length) return <OwnedWork home={home} />;
  const visible = approved.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeading label="05 / SELECTED WORK">
          Ideas Turned Into Impact.
        </SectionHeading>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects"
        >
          {projectCategories.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visible.map((p) => (
            <article key={p.id}>
              <Image src={p.image} width={1200} height={800} alt={p.imageAlt} />
              <p className="eyebrow">
                {p.category} / {p.client}
              </p>
              <h3>{p.title}</h3>
              <p>{p.challenge}</p>
              <p>{p.approach}</p>
              <p>{p.technologies.join(" · ")}</p>
              {p.results && <p>{p.results}</p>}
              <a
                href={p.url}
                className="inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore project <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
