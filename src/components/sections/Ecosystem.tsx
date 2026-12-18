"use client";
import "./ecosystem.css";
import Image from "next/image";
import { useRef } from "react";
import { useJourneyScroll } from "./useJourneyScroll";
import { ArrowRight, ArrowUpRight, ArrowLeft, Orbit } from "lucide-react";
import { posters, Universe } from "@/components/universe/Universe";
import { ventures } from "@/data/ventures";

function VentureInfo({ venture: v }: { venture: (typeof ventures)[number] }) {
  return (
    <>
      <p className="world-name">{v.name}</p>
      <h3>{v.title}</h3>
      <p className="world-description">{v.description}</p>
      <ul className="capability-list">
        {v.capabilities.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <a
        className="world-link"
        href={v.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {v.cta}
        <ArrowUpRight size={17} aria-hidden />
      </a>
    </>
  );
}

export function Ecosystem() {
  const { section, stage, selected, select } = useJourneyScroll();
  const overview = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const index = ventures.findIndex((v) => v.id === selected);
  const active = ventures[index];

  function step(direction: number) {
    const next =
      index < 0
        ? direction > 0
          ? 0
          : ventures.length - 1
        : (index + direction + ventures.length) % ventures.length;
    select(ventures[next].id);
  }

  function focusOverview() {
    select(undefined);
    overview.current?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={section}
      className="ecosystem-section"
      id="ecosystem"
      data-world={selected ?? "overview"}
      aria-labelledby="universe-title"
      onKeyDown={(event) => {
        if (event.key === "Escape" && active) focusOverview();
      }}
    >
      <div ref={stage} className="container journey">
        <header className="journey-header">
          <h2 className="eyebrow" id="universe-title">
            Our universe
          </h2>
          <div className="journey-controls">
            <button
              ref={overview}
              className="overview-control"
              aria-pressed={!active}
              aria-label={
                active ? "Return to universe overview" : "Universe overview"
              }
              onClick={() => select(undefined)}
            >
              <Orbit size={18} aria-hidden />
              Overview
            </button>
            <button aria-label="Previous venture" onClick={() => step(-1)}>
              <ArrowLeft size={18} aria-hidden />
            </button>
            <button aria-label="Next venture" onClick={() => step(1)}>
              <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </header>

        <div
          className="ecosystem-scene"
          onTouchStart={(e) => {
            const first = e.touches[0];
            touch.current =
              e.touches.length === 1
                ? { x: first.clientX, y: first.clientY }
                : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            const origin = touch.current;
            touch.current = null;
            if (!origin || e.touches.length) return;
            const end = e.changedTouches[0];
            const dx = origin.x - end.clientX;
            if (
              Math.abs(dx) > 48 &&
              Math.abs(dx) > 1.6 * Math.abs(origin.y - end.clientY)
            )
              step(dx > 0 ? 1 : -1);
          }}
        >
          <Universe ecosystem selected={selected} onSelect={select} />
        </div>

        <div
          className="venture-tabs"
          role="tablist"
          aria-label="Select a venture"
        >
          {ventures.map((v, i) => (
            <button
              key={v.id}
              role="tab"
              id={`venture-tab-${v.id}`}
              aria-selected={selected === v.id}
              aria-controls={`venture-panel-${v.id}`}
              tabIndex={i === Math.max(0, index) ? 0 : -1}
              data-world={v.id}
              onClick={() => select(v.id)}
              onKeyDown={(event) => {
                const keys: Record<string, number> = {
                  ArrowRight: (i + 1) % ventures.length,
                  ArrowLeft: (i + ventures.length - 1) % ventures.length,
                  Home: 0,
                  End: ventures.length - 1,
                };
                const next = keys[event.key];
                if (next === undefined) return;
                event.preventDefault();
                const id = ventures[next].id;
                select(id);
                document
                  .getElementById(`venture-tab-${id}`)
                  ?.focus({ preventScroll: true });
              }}
            >
              <span className="world-thumbnail" aria-hidden>
                <Image
                  alt=""
                  src={posters[v.id]}
                  sizes="(max-width:740px) 59px, 87px"
                  fetchPriority="low"
                />
              </span>
              <span>
                {v.name}
                <small>{v.world}</small>
              </span>
              <ArrowUpRight size={17} aria-hidden />
            </button>
          ))}
        </div>

        <div className="world-copy">
          <div
            className="world-summary"
            inert={!!active}
            aria-hidden={!!active}
          >
            <h3>
              Three worlds.
              <br />
              <span>Find your connection.</span>
            </h3>
            <p className="world-description">
              Explore the businesses behind Neto, from software engineering and
              brand growth to global education and travel.
            </p>
            <button
              className="world-link"
              onClick={() => {
                select("technology");
                document
                  .getElementById("venture-tab-technology")
                  ?.focus({ preventScroll: true });
              }}
            >
              Start with Neto Tech <ArrowRight size={17} aria-hidden />
            </button>
          </div>
          {ventures.map((v) => (
            <div
              key={v.id}
              id={`venture-panel-${v.id}`}
              role="tabpanel"
              aria-labelledby={`venture-tab-${v.id}`}
              className="venture-detail"
              inert={v.id !== selected}
              aria-hidden={v.id !== selected}
              tabIndex={0}
            >
              <VentureInfo venture={v} />
            </div>
          ))}
        </div>
        <span className="sr-only" role="status">
          {active ? `${active.name}. ${active.title}` : "Universe overview"}
        </span>
        <noscript>
          <div className="world-directory">
            {ventures.map((v) => (
              <article data-world={v.id} key={v.id}>
                <VentureInfo venture={v} />
              </article>
            ))}
          </div>
        </noscript>
      </div>
    </section>
  );
}
