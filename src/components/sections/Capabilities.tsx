import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const capabilities = [
  {
    name: "Software & platforms",
    artwork: "software-engineering",
    description:
      "Websites, mobile apps, CRM systems and dashboards built around your operations.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "AI & automation",
    artwork: "artificial-intelligence",
    description:
      "Connect inquiries, workflows and internal tools to reduce repetitive work.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "Brand & digital growth",
    artwork: "digital-growth",
    description:
      "Search, social and paid campaigns shaped around your audience and goals.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
  {
    name: "Film, content & production",
    artwork: "creative-production",
    description:
      "Brand films, podcasts, interviews and creative content with a clear point of view.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
  {
    name: "Mobile products",
    artwork: "mobile-products",
    description:
      "Plan your studies and travel in one place with the Neto Group App.",
    team: "Neto Group App",
    link: "https://netogroup.ai/",
  },
  {
    name: "Connected services",
    artwork: "connected-services",
    description:
      "Access visa support, manage your profile and keep track of referrals and rewards.",
    team: "Neto Group App",
    link: "https://netogroup.ai/about-us/",
  },
];

export function Capabilities({ home = false }: { home?: boolean }) {
  if (home)
    return (
      <section className="section expertise" id="capabilities">
        <div className="container">
          <div className="expertise-heading">
            <SectionHeading label="Our capabilities">
              Good thinking. <span className="muted-heading">Put to work.</span>
            </SectionHeading>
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
                        <Image
                          src={`/images/capabilities/${c.artwork}.webp`}
                          alt=""
                          width={1280}
                          height={720}
                          sizes="(max-width: 700px) 44vw, (max-width: 1600px) 30vw, 460px"
                        />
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
          {capabilities.map((c) => (
            <a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="capability-row"
              data-reveal
            >
              <Image
                src={`/images/capabilities/${c.artwork}.webp`}
                alt=""
                width={1280}
                height={720}
                sizes="160px"
              />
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
