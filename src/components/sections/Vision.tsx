import { ArrowUpRight } from "lucide-react";
export function Vision() {
  return (
    <section className="vision-section" id="vision">
      <div className="horizon" aria-hidden="true" />
      <div className="container vision-content" data-reveal>
        <h2>
          Built here.
          <br />
          <span>Made for a wider world.</span>
        </h2>
        <div className="vision-aside">
          <p>
            Starting from Nepal, we are building connections across technology,
            education and travel. Practical services today. A platform for what
            comes next.
          </p>
          <a className="inline-link" href="/about">
            Our direction <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
