"use client";

import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/data/ventures";

const principles = {
  technology: ["Build", "Software that serves a purpose."],
  digital: ["Grow", "Brands with something to say."],
  platform: ["Connect", "Services that open doors."],
};

export function Principles() {
  return (
    <div className="principles">
      {ventures.map(({ id, name }) => {
        const [title, line] = principles[id];
        return (
          <a
            key={id}
            href="#ecosystem"
            data-venture={id}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.altKey ||
                event.shiftKey
              )
                return;
              event.preventDefault();
              window.dispatchEvent(
                new CustomEvent("neto:select", { detail: id }),
              );
              document
                .getElementById("venture-tab-" + id)
                ?.focus({ preventScroll: true });
            }}
          >
            <h3>{title}</h3>
            <p>{line}</p>
            <span>
              {name} <ArrowUpRight size={15} aria-hidden />
            </span>
          </a>
        );
      })}
    </div>
  );
}
