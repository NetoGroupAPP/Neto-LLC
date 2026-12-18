import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { ventures } from "@/data/ventures";
import { projects } from "@/data/projects";
import {
  Leadership,
  Results,
  Partnership,
} from "@/components/sections/Corporate";
import "./about.css";

export const metadata = pageMetadata(
  "About Neto LLC | Our Businesses and Purpose",
  "/about",
  "Meet Neto Tech, Neto Digital and the Neto Group App. Learn how Neto LLC connects software engineering, marketing and mobile products, and explore partnerships.",
);

const identity = {
  technology: {
    image: "tech-logo.png",
    width: 720,
    height: 191,
    area: "Software engineering",
    description:
      "Neto Tech builds customer websites, mobile apps and the internal tools that help teams run a business.",
    focus: "Business software, CRM and automation",
  },
  digital: {
    image: "digital-logo.webp",
    width: 725,
    height: 725,
    area: "Digital marketing",
    description:
      "Neto Digital helps brands reach an audience through search, advertising and original content.",
    focus: "SEO, paid media, video and podcasts",
  },
  platform: {
    image: "group-logo.svg",
    width: 235,
    height: 115,
    area: "Mobile product",
    description:
      "The Neto Group App brings education and travel services into a single mobile account.",
    focus: "Study abroad, test booking, visas and travel",
  },
};
export default function AboutPage() {
  return (
    <main id="main" className="about-page">
      <header className="container profile-heading">
        <div>
          <p className="eyebrow">ABOUT NETO LLC</p>
          <h1>
            One Vision. <span>Infinite Possibilities.</span>
          </h1>
        </div>
        <Image
          src="/images/atmosphere/shared-vision.webp"
          alt=""
          width={1664}
          height={936}
          sizes="(max-width:700px) 100vw, 50vw"
        />
        <p>
          Neto LLC brings together software engineering, digital marketing and
          mobile products. Neto Tech and Neto Digital work with organizations on
          software and marketing. The Neto Group App serves people planning
          their education and travel.
        </p>
      </header>
      <section className="container business-map" aria-labelledby="map-title">
        <h2 id="map-title">Neto LLC</h2>
        <div className="company-ventures">
          {ventures.map((v) => {
            const mark = identity[v.id];
            const project = projects.find(
              (p) => p.kind !== "client" && p.business === v.id,
            );
            return (
              <article key={v.id} data-business={v.id}>
                <div className="venture-mark">
                  <Image
                    src={"/images/brand/" + mark.image}
                    alt=""
                    width={mark.width}
                    height={mark.height}
                  />
                </div>
                <p className="eyebrow">{mark.area}</p>
                <h3>{v.name}</h3>
                <p>{mark.description}</p>
                <p>{mark.focus}</p>
                {project && (
                  <Link className="inline-link" href={"/work/" + project.slug}>
                    {project.kind === "product"
                      ? "View the app"
                      : "View website profile"}{" "}
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
        <div className="venture-websites" aria-label="Official websites">
          {ventures.map((v) => (
            <a
              key={v.id}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {new URL(v.url).hostname} <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
      <section className="container purpose-section">
        <div>
          <p className="eyebrow">OUR PURPOSE</p>
          <h2>
            What happens <span>after the first click?</span>
          </h2>
          <Image
            src="/images/capabilities/software-engineering.webp"
            width={1280}
            height={720}
            sizes="(max-width:700px) 80vw, 40vw"
            alt=""
          />
        </div>
        <div>
          <p className="purpose-lead">
            A campaign creates interest. A useful product gives someone a reason
            to return.
          </p>
          <p>
            Consider a student looking for a university. A search campaign can
            help them discover a course. A well-designed application can help
            them compare destinations and book a test. Those are different
            tasks, and each calls for a different kind of expertise.
          </p>
          <dl>
            <div>
              <dt>Mission</dt>
              <dd>
                Help businesses turn a customer’s first question into a service
                they can use, with clear communication and dependable software.
              </dd>
            </div>
            <div>
              <dt>Vision</dt>
              <dd>
                Make it easier for people to pursue education, travel and
                business opportunities across borders.
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="principles" className="container business-principles">
        <h2>How we work.</h2>
        <div>
          {[
            [
              "Start with the actual need.",
              "Understand the people, constraints and decisions behind a brief before choosing a technology or channel.",
            ],
            [
              "Make the next step clear.",
              "Use plain language and design around the task, from a first inquiry to a completed application.",
            ],
            [
              "Plan for change.",
              "Start with a useful release. Let feedback guide the next feature, campaign or improvement.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="container">
        <Results />
        <Leadership />
      </div>
      <Partnership />
    </main>
  );
}
