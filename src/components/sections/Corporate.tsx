import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { leadership, corporateResults } from "@/data/corporate";
import { approvedMetrics, type Metric } from "@/data/projects";
import { company } from "@/data/company";
import "./corporate.css";

export function Results({
  items = corporateResults,
  corporate = true,
}: {
  items?: Metric[];
  corporate?: boolean;
}) {
  const visible = approvedMetrics(items).filter(
    (item) => !corporate || item.attribution === company.name,
  );
  if (!visible.length) return null;
  return (
    <section className="results-block">
      <h2>{corporate ? "Neto LLC in figures" : "Results"}</h2>
      <dl>
        {visible.map((m) => (
          <div key={m.label + m.period}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
            <dd>
              <a className="inline-link" href={m.source}>
                {m.attribution} · {m.period} <ArrowUpRight size={16} />
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Leadership() {
  const people = leadership.filter(
    (p) =>
      p.verified &&
      p.approved &&
      p.portrait.approved &&
      p.name.trim() &&
      p.designation.trim() &&
      p.biography.trim() &&
      p.responsibilities.trim() &&
      p.portrait.src &&
      p.portrait.alt,
  );
  if (!people.length) return null;
  return (
    <section className="leadership">
      <h2>Leadership</h2>
      {people.map((p) => (
        <article key={p.name}>
          <Image
            src={p.portrait.src}
            alt={p.portrait.alt}
            width={p.portrait.width}
            height={p.portrait.height}
            sizes="(max-width:700px) 86vw, 370px"
          />
          <div>
            <h3>{p.name}</h3>
            <p>{p.designation}</p>
            <p>{p.biography}</p>
            <p>{p.responsibilities}</p>
            {p.profile?.startsWith("https://") && (
              <a href={p.profile} className="inline-link">
                Professional profile <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
export function Partnership() {
  return (
    <section id="partnerships" className="partnership">
      <div className="container">
        <div data-reveal>
          <p className="eyebrow">INTERNATIONAL PARTNERSHIPS</p>
          <h2>
            Building Beyond <br />
            <span>Boundaries.</span>
          </h2>
        </div>
        <div>
          <p>
            Work with Neto Tech on product development or software outsourcing.
            Bring Neto Digital into a campaign, or talk to Neto LLC about a
            strategic partnership across businesses.
          </p>
          <Link
            className="button button-primary"
            href="/contact?interest=partnership#contact"
          >
            Discuss a Partnership <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
