"use client";
import { useState } from "react";
import { InteractiveButton } from "./InteractiveButton";
import { Plus, X } from "lucide-react";
const stops = [
  ["Request", "A customer asks for a replacement. The model identifies the order it needs to check."],
  [
    "Agent harness",
    "Software looks up the shipment, keeps the facts together and checks who can authorize a replacement.",
  ],
  [
    "Reviewed reply",
    "A specialist checks the draft against the carrier update and decides whether to replace the parcel.",
  ],
];
export function Crossing() {
  const [choice, set] = useState<number | null>(null);
  return (
    <figure
      aria-label="How a request crosses the system"
      className="crossing"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(null);
      }}
    >
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet="/images/valley-760.webp 760w, /images/valley-1144.webp 1144w"
          sizes="100vw"
        />
        <source
          srcSet="/images/crossing-1200.webp 1200w, /images/crossing-2172.webp 2172w"
          sizes="100vw"
        />
        <img
          src="/images/crossing-2172.webp"
          width={2172}
          height={724}
          fetchPriority="high"
          alt="An illustrated viaduct spans a mountain valley. Select a stop to follow a customer request."
        />
      </picture>
      <div className="crossRoute">
        <i aria-hidden="true" />
        <span className="dispatch" aria-hidden="true">
          <svg viewBox="0 0 38 26" fill="none" width="38" height="26">
            <path d="M2 2H36V24H2Z" fill="var(--paper)" stroke="currentColor" />
            <path d="M2 24L15 11M36 24L23 11M2 2L19 15L36 2" stroke="currentColor" />
            <circle cx="19" cy="14" r="3" fill="var(--burn)" />
          </svg>
        </span>
        {stops.map(([name, info], i) => (
          <div key={name} className="stop">
            <InteractiveButton
              aria-expanded={choice === i}
              aria-controls={"note-" + i}
              onClick={() => set(choice === i ? null : i)}
            >
              <span>{choice === i ? <X /> : <Plus />}</span>
              <strong>{name}</strong>
            </InteractiveButton>
            <div className="note fade" id={"note-" + i} hidden={choice !== i}>
              {info}
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="dropLine" />
    </figure>
  );
}
