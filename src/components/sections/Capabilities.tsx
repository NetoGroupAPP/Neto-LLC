import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const capabilities = [
  {
    name: "Software & platforms",
    description:
      "Websites, mobile apps, CRM systems and dashboards built around your operations.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "AI & automation",
    description:
      "Connect inquiries, workflows and internal tools to reduce repetitive work.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "Brand & digital growth",
    description:
      "Search, social and paid campaigns shaped around your audience and goals.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
  {
    name: "Film, content & production",
    description:
      "Brand films, podcasts, interviews and creative content with a clear point of view.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
];
export function Capabilities({ home = false }: { home?: boolean }) {
  if (home)
    return (
      <section className="section expertise" id="capabilities">
        <div className="container">
          <div className="expertise-heading">
            <SectionHeading label="Our capabilities">
              Good thinking.
              <br />
              <span className="muted-heading">Put to work.</span>
            </SectionHeading>
            <svg viewBox="0 0 680 245" className="signal" aria-hidden="true">
              <defs>
                <linearGradient id="signal-light">
                  <stop stopColor="#3897ff" stopOpacity="0" />
                  <stop offset=".2" stopColor="#67baff" />
                  <stop offset=".56" stopColor="#bcc9ff" />
                  <stop offset=".82" stopColor="#c080ff" />
                  <stop offset="1" stopColor="#c080ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="url(#signal-light)" fill="none">
                {Array.from({ length: 32 }, (_, i) => (
                  <path
                    key={i}
                    opacity={0.24 + i * 0.014}
                    strokeWidth=".8"
                    d={`M0 ${164 - i * 2} C 175 ${214 - i * 7},177 ${-118 + i * 8},337 ${109 + i * 1.8} S 514 ${173 - i * 11},680 ${127 + i}`}
                  />
                ))}
              </g>
            </svg>
          </div>
          <div className="disciplines">
            {Array.from(new Set(capabilities.map((c) => c.team))).map(
              (team) => (
                <div key={team}>
                  <p className="discipline-name">{team}</p>
                  {capabilities
                    .filter((c) => c.team === team)
                    .map((c) => (
                      <a
                        href={c.link}
                        key={c.name}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <h3>
                          {c.name}
                          <ArrowUpRight size={20} aria-hidden />
                        </h3>
                        <p>{c.description}</p>
                      </a>
                    ))}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    );

  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="container capabilities-layout">
        <SectionHeading label="OUR CAPABILITIES">
          Good thinking.
          <br />
          <span className="muted-heading">Put to work.</span>
        </SectionHeading>
        <div className="capability-rows">
          {capabilities.map((c, i) => (
            <a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="capability-row"
              data-reveal
            >
              <span className="eyebrow">0{i + 1}</span>
              <div>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <span className="capability-team">{c.team}</span>
              </div>
              <ArrowUpRight size={21} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
