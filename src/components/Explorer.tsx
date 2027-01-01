"use client";
import { useState } from "react";
import { layers, examples } from "@/content";
import { Choices } from "./Choices";
import { number } from "./shared";
import {
  ArrowRight,
  ArrowDown,
  ArrowLeft,
  Mail,
  Sparkles,
  Route,
  Database,
  ShieldCheck,
  NotebookTabs,
  CheckCheck,
  UserRound,
  Send,
  ChevronDown,
} from "lucide-react";

const nodes = [
  [
    "Objective",
    "A customer asks for a replacement. The support system passes in their message and a verified order number.",
    "Accept a structured request tied to an authenticated ticket and a single task.",
  ],
  layers[0],
  layers[4],
  layers[3],
  layers[1],
  layers[2],
  layers[5],
  [
    "Human review",
    "A specialist reads the checked draft and decides whether to offer a replacement. Until then, the draft stays private.",
    "Bind approval to an exact draft version. If anything changes, require a new decision.",
  ],
  [
    "Output",
    "The customer gets the approved reply. Shipping a replacement is a separate action with its own permission check.",
    "Log the delivery receipt and close the task. Treat fulfillment as a separate, authorized transaction.",
  ],
];
const icons = [Mail, Sparkles, Route, ShieldCheck, Database, NotebookTabs, CheckCheck, UserRound, Send];
const transfers = [
  "Send the objective to the model",
  "Propose a lookup to the coordinator",
  "Check access before calling a tool",
  "Allow a read-only shipment lookup",
  "Keep the result with the ticket",
  "Compare the draft with the facts",
  "Pass exceptions to a specialist",
  "Send only the approved version",
  "Record the outcome",
];
export function Explorer() {
  const [index, choose] = useState(0);
  const [title, body, tech] = nodes[index];
  return (
    <section id="architecture" aria-label="Interactive architecture" className="architecture">
      <label className="phonePath">
        Follow the request
        <select
          aria-label="Follow the request"
          value={index}
          onChange={(e) => choose(Number(e.target.value))}
        >
          {nodes.map(([label], i) => (
            <option key={label} value={i}>
              {i + 1}. {label}
            </option>
          ))}
        </select>
        <span>
          {index ? nodes[index - 1][0] : "Start"} <ArrowRight /> <b>{title}</b> <ArrowRight />{" "}
          {nodes[index + 1]?.[0] ?? "Done"}
        </span>
      </label>
      <div className="drawing">
        <Choices
          className="network"
          label="Software architecture"
          items={nodes.map((n) => n[0])}
          value={index}
          select={choose}
          render={(name, i) => {
            const Icon = icons[i],
              Arrow = i === 2 || i === 5 ? ArrowDown : i === 3 || i === 4 ? ArrowLeft : ArrowRight;
            return (
              <>
                <span>
                  <Icon />
                  {name}
                </span>
                {i < 8 && <Arrow className="direction" />}
              </>
            );
          }}
        />
      </div>
      <div className="inspect">
        <div aria-live="polite" className="fade" key={index}>
          <p className="mono">Support example · {number(index)} / 09</p>
          <h2>{title}</h2>
          <p>{body}</p>
          <p className="transfer">
            <ArrowRight />
            {transfers[index]}
          </p>
        </div>
        <details>
          <summary>
            Technical notes
            <ChevronDown />
          </summary>
          <p>{tech}</p>
        </details>
      </div>
    </section>
  );
}
const cases = [
  ["Invoice received", "Compare totals", "Flag a mismatch"],
  ["Parcel delayed", "Check tracking", "Review a reply"],
  ["Policy question", "Find a source", "Cite the policy"],
  ["New employee", "Check approvals", "Create an account"],
];
export function Workflows() {
  const [c, set] = useState(0);
  return (
    <div className="workflows">
      <Choices
        className="caseList"
        label="Illustrative workflows"
        items={examples.map((v) => v[0])}
        value={c}
        select={set}
      />
      <div className="caseExample fade" aria-live="polite" key={c}>
        <ol>
          {cases[c].map((v, i) => (
            <li key={v}>
              {i > 0 && <ArrowRight />}
              {v}
            </li>
          ))}
        </ol>
        <p>{examples[c][1]}</p>
      </div>
    </div>
  );
}
