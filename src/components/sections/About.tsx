import Image from "next/image";
import { Principles } from "./Principles";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <SectionHeading label="THE COMPANY">
              <span className="muted-heading">Different expertise.</span>
              <br />A common direction.
            </SectionHeading>
            <Image
              src="/images/atmosphere/shared-vision.webp"
              width={1664}
              height={936}
              alt=""
              className="shared-light"
              sizes="(max-width: 800px) 100vw, (max-width: 1600px) 46vw, 760px"
            />
          </div>
          <div className="about-copy" data-reveal>
            <p className="lead">
              A product needs more than code. A brand needs more than a
              campaign. And opportunity needs a way to reach people.
            </p>
            <p>
              Neto Tech builds software for businesses. Neto Digital helps
              brands reach customers. The Neto Group App connects people with
              education and travel services. Neto LLC brings these businesses
              and products together.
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
