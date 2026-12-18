"use client";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Universe } from "@/components/universe/Universe";
import { ventures, type VentureId } from "@/data/ventures";
export function Hero() {
  function select(id: VentureId) {
    window.dispatchEvent(new CustomEvent("neto:select", { detail: id }));
  }
  return (
    <section id="home" className="hero">
      <div className="hero-universe">
        <Universe onSelect={select} />
      </div>
      <div className="container hero-copy">
        <p className="eyebrow hero-eyebrow">
          NETO LLC <span /> A CONNECTED COMPANY
        </p>
        <h1 data-reveal>
          <span className="hero-line">Independent worlds.</span>
          <span className="hero-line hero-line-muted">Shared ambition.</span>
        </h1>
        <p className="hero-description">
          We build technology, grow brands and connect people to global
          opportunities. Two specialist businesses. One mobile platform.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#ecosystem">
            Explore our universe <ArrowUpRight size={18} />
          </a>
          <Link className="button button-text" href="/work" prefetch={false}>
            Discover our work <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="container hero-bottom">
        <a href="#about" className="scroll-cue">
          <ArrowDown size={16} /> A CLOSER LOOK
        </a>
        <div className="hero-worlds">
          {ventures.map((v) => (
            <button key={v.id} onClick={() => select(v.id)}>
              <span style={{ background: v.color }} />
              {v.name}
              <ArrowUpRight size={13} />
            </button>
          ))}
        </div>
        <span className="hero-edition">
          TECHNOLOGY. MARKETING. MOBILE PRODUCTS.
        </span>
      </div>
    </section>
  );
}
