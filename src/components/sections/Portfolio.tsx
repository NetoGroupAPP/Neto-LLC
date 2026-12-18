import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, usefulFilters } from "@/data/projects";
import { OwnedWork } from "./OwnedWork";
import { WorkIndex } from "./WorkIndex";

export function Portfolio({ home = false }: { home?: boolean }) {
  if (!projects.length) return null;
  if (home)
    return (
      <section className="section owned-work" id="work">
        <div className="container">
          <div className="section-top">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">OUR WORK</p>
              <h2>
                Products and
                <br />
                <span className="muted-heading">platforms.</span>
              </h2>
              <Link href="/work" className="inline-link">
                Explore the portfolio <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <OwnedWork items={projects.filter((p) => p.kind !== "client")} home />
        </div>
      </section>
    );
  return <WorkIndex items={projects} categories={usefulFilters(projects)} />;
}
