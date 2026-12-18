import { Principles } from "./Principles";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <SectionHeading label="THE COMPANY">
            <span className="muted-heading">Different expertise.</span>
            <br />A common direction.
          </SectionHeading>
          <div className="about-copy" data-reveal>
            <p className="lead">
              A product needs more than code. A brand needs more than a
              campaign. And opportunity needs a way to reach people.
            </p>
            <p>
              Neto connects software engineering, digital marketing and a mobile
              services platform. Each business has its own focus. Together, they
              connect what you build with the people it is built for.
            </p>
            <a className="inline-link" href="/about">
              Get to know Neto <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Principles />
      </div>
    </section>
  );
}
