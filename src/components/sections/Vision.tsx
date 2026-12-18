import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
export function Vision() {
  return (
    <section className="vision-section" id="vision">
      <div className="horizon" aria-hidden="true">
        <Image
          src="/images/atmosphere/future-horizon.webp"
          alt=""
          width={1904}
          height={816}
          sizes="(max-width: 700px) 160vw, (max-width: 1000px) 125vw, 100vw"
        />
      </div>
      <div className="container vision-content" data-reveal>
        <h2>
          Built together.
          <br />
          <span>Made for a wider world.</span>
        </h2>
        <div className="vision-aside">
          <p>
            A student looking abroad needs more than a list of universities. Our
            goal is to connect finding a course, preparing documents and
            arranging travel in one journey.
          </p>
          <a
            className="inline-link"
            href="/contact?interest=partnership#contact"
          >
            Discuss a Partnership <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
