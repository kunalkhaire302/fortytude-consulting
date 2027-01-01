"use client";
import { useSyncExternalStore } from "react";
import { phases } from "@/content";
import { number } from "./shared";
import { ArrowRight, Check, MapPin, Pencil, Signal, TriangleAlert } from "lucide-react";
function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
function phase() {
  const index = phases.findIndex((_, i) => location.hash === "#phase-" + i);
  return index < 0 ? 0 : index;
}
const observations = [
  "Two jobs overlap. The dispatcher needs to catch the clash before assigning the second visit.",
  "Reserve time for travel and check availability before confirming either appointment.",
  "The planner now moves the second job into the next available slot.",
  "Try assigning both jobs at once. The planner rejects the clash and keeps the valid schedule.",
  "Dispatchers report that a supply stop takes longer. Update the buffer and watch for late arrivals.",
];
const changes = [
  "Two bookings, one technician",
  "Add a travel rule",
  "A working schedule",
  "Conflict test passed",
  "Adjust travel time",
];
export function Process() {
  const index = useSyncExternalStore(subscribe, phase, () => 0);
  const [title, , client, engineering, result] = phases[index];
  return (
    <>
      <nav id="phases" className="phaseNav" tabIndex={-1} aria-label="Project phases">
        {phases.map(([name], i) => (
          <a key={name} href={"#phase-" + i} aria-current={i === index ? "step" : undefined}>
            <span className="mono">{number(i)}</span>
            {name}
          </a>
        ))}
      </nav>
      <section className="processGrid">
        <div className={"planner step" + index}>
          <p className="mono">Illustrative project / Dispatch planner</p>
          <h2 aria-live="polite">{changes[index]}</h2>
          <div className="phaseMeter" aria-label={"Phase " + (index + 1) + " of 5"} role="img">
            {phases.map(([p], i) => (
              <i className={i <= index ? "done" : ""} key={p} />
            ))}
          </div>
          <div className="schedule">
            <div className="hours">
              <span>09:00</span>
              <span>10:00</span>
              <span>11:00</span>
              <span>12:00</span>
            </div>
            <div className="slots">
              <b>
                <MapPin />
                Site A
              </b>
              <b>
                <MapPin />
                Site B
              </b>
              {index > 0 && <span>{index === 4 ? 45 : 30} min</span>}
            </div>
            <div className="planStatus">
              {
                [
                  <TriangleAlert key="issue" />,
                  <Pencil key="plan" />,
                  <ArrowRight key="build" />,
                  <Check key="test" />,
                  <Signal key="live" />,
                ][index]
              }
              {
                [
                  "Conflict · 09:45",
                  "Proposed buffer",
                  "Rescheduled · 10:30",
                  "Double booking blocked",
                  "New start · 10:45",
                ][index]
              }
            </div>
          </div>
          <p key={index} className="fade">
            {observations[index]}
          </p>
        </div>
        <div className="phaseText fade" key={title}>
          <h2>{title}</h2>
          <dl>
            {[
              ["Your part", client],
              ["Engineering work", engineering],
              ["What you leave with", result],
            ].map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          {index < 4 ? (
            <a
              className="textLink"
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                const nav = document.getElementById("phases");
                nav?.focus({ preventScroll: true });
                nav?.scrollIntoView({ block: "start" });
              }}
              href={"#phase-" + (index + 1)}
            >
              Next · {phases[index + 1][0]}
              <ArrowRight />
            </a>
          ) : (
            <a className="textLink" href="/contact/">
              Discuss a project
              <ArrowRight />
            </a>
          )}
        </div>
      </section>
    </>
  );
}
