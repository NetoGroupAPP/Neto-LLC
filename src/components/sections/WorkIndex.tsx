"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ventures } from "@/data/ventures";
import { OwnedWork } from "./OwnedWork";

export function WorkIndex({
  items,
  categories,
}: {
  items: Project[];
  categories: ProjectCategory[];
}) {
  const [filter, setFilter] = useState<ProjectCategory | "All projects">(
    "All projects",
  );
  const visible = items.filter(
    (p) => filter === "All projects" || p.categories.includes(filter),
  );
  const own = visible.filter((p) => p.kind !== "client");
  const clients = visible.filter((p) => p.kind === "client");
  return (
    <div className="container work-index" id="work">
      {!!categories.length && (
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects"
        >
          {(["All projects", ...categories] as const).map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      {own.length > 0 && (
        <section className="collection">
          <h2>Our products and platforms</h2>
          <OwnedWork items={own} />
        </section>
      )}
      {clients.length > 0 && (
        <section className="collection">
          <h2>Client projects and case studies</h2>
          <div className="project-grid">
            {clients.map((p) => {
              const img = p.images[0];
              return (
                <article key={p.id}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width:700px) 90vw, 45vw"
                  />
                  <p>
                    {p.client} · Delivered by{" "}
                    {ventures.find((v) => v.id === p.business)?.name}
                  </p>
                  <h3>
                    <Link href={"/work/" + p.slug}>{p.title}</Link>
                  </h3>
                  <p>{p.summary}</p>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
