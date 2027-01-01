"use client";
import { InteractiveButton } from "./InteractiveButton";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { number } from "./shared";

const calls = [
  ["AI model", "Proposes a next step", "M305 208L210 113H120"],
  ["Tools", "Connect to live data", "M551 317L638 230H732"],
  ["Memory", "Keeps task context", "M251 410L164 497H68"],
  ["Verification", "Checks the result", "M507 536L587 616H699"],
];
export function Assembly() {
  const [active, select] = useState(0);
  const [x, y] = [
    active === 0 ? 0 : active === 1 ? 0 : active === 2 ? -1 : 1,
    active === 1 ? 1 : active === 4 ? -1 : 0,
  ];
  return (
    <figure className="figure">
      <div
        className="art"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const a = e.currentTarget,
            r = a.getBoundingClientRect();
          a.style.setProperty("--dx", ((e.clientX - r.left) / r.width - 0.5) * 12 + "px");
          a.style.setProperty("--dy", ((e.clientY - r.top) / r.height - 0.5) * 10 + "px");
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty("--dx", "0px");
          e.currentTarget.style.setProperty("--dy", "0px");
        }}
      >
        <svg viewBox="0 0 800 720" className="board" aria-hidden="true">
          <defs>
            <pattern id="grid" width="88" height="42" patternUnits="userSpaceOnUse">
              <path d="M0 0L88 42M0 42L88 0" stroke="currentColor" strokeWidth=".6" fill="none" />
            </pattern>
          </defs>
          <path fill="url(#grid)" d="M-150 -50H950V770H-150Z" />
          {[
            "M401 400L770 224H895",
            "M430 414L771 251H834L905 217",
            "M424 435L762 274H845",
            "M461 467L744 602H823L947 661",
            "M488 456L743 578H810",
            "M410 477L134 609H52L-16 641",
            "M383 458L155 567H79L-54 630",
            "M485 424L125 252H39L-78 196",
            "M460 393L181 260H105L-10 205",
            "M500 435L811 435L947 370",
            "M457 385L457 173L649 81",
            "M390 358L390 123L273 67",
          ].map((d, i) => (
            <path
              key={d}
              d={d}
              stroke="currentColor"
              fill="none"
              className={i % 3 === 0 ? "trace" : ""}
            />
          ))}
          {[
            [770, 224],
            [762, 274],
            [744, 602],
            [134, 609],
            [79, 567],
            [125, 252],
            [105, 260],
            [649, 81],
            [273, 67],
            [39, 252],
            [743, 578],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={4.5}
              stroke="currentColor"
              fill={i % 3 ? "#fff" : "#b9f447"}
            />
          ))}
        </svg>
        <div className="assembly" style={{ translate: x * 2 + "px " + y * 3 + "px" }}>
          <picture>
            <source
              srcSet="/images/assembly-sm.webp 800w, /images/assembly.webp 1600w"
              sizes="(max-width: 760px) 90vw, 43vw"
            />

            <img
              width="1600"
              height="1600"
              src="/images/assembly.webp"
              alt="Exploded view of an AI model connected to tools, memory and verification."
              fetchPriority="high"
            />
          </picture>
        </div>
        <svg viewBox="0 0 800 720" className="leaders" aria-hidden="true">
          {calls.map(([, , d], i) => {
            const [cx, cy] = d.slice(1).split("L")[0].split(" ");
            return (
              <g key={d} className={active === i + 1 ? "selected" : ""}>
                <path d={d} />
                <circle cx={cx} cy={cy} r="6" />
              </g>
            );
          })}
        </svg>
        {calls.map(([name], i) => (
          <InteractiveButton
            key={name}
            aria-pressed={active === i + 1}
            onClick={() => select(active === i + 1 ? 0 : i + 1)}
            className={"call mono pin" + i}
          >
            {name}
          </InteractiveButton>
        ))}
      </div>
      <figcaption>
        <div aria-live="polite">
          <span className="mono">Fig. {number(active)}</span>
          <span>{active ? calls[active - 1][1] : "Agent harness"}</span>
        </div>
        <InteractiveButton
          className="round"
          aria-label="Previous layer"
          onClick={() => select((active + 4) % 5)}
        >
          <ArrowLeft />
        </InteractiveButton>
        <InteractiveButton
          className="round"
          aria-label="Next layer"
          onClick={() => select((active + 1) % 5)}
        >
          <ArrowRight />
        </InteractiveButton>
      </figcaption>
    </figure>
  );
}
