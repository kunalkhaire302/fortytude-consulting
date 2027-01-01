import { CTA, TextLink } from "@/components/shared";
import { Crossing } from "@/components/Assembly";
import { Simulator } from "@/components/Simulator";
import { services, phases } from "@/content";
import { ArrowUpRight, Database, NotebookTabs, ShieldCheck, FileCheck2 } from "lucide-react";
import { meta } from "@/meta";

export const metadata = meta(
  "/",
  "Fortytude Consulting | Software & AI Engineering",
  "We build custom software and agent harnesses that connect AI to the tools, rules and decisions behind your work.",
);
export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="heroCopy wrap">
          <h1>
            Intelligence, <em>engineered.</em>
          </h1>
          <div className="offer">
            <p>
              We build custom software and agent harnesses that connect AI to your business systems and
              keep people in control.
            </p>
            <div className="actions">
              <CTA label="Discuss your project" />
              <TextLink href="/agent-harnesses/">Explore agent harnesses</TextLink>
            </div>
          </div>
        </div>
        <Crossing />
      </div>
      <section id="harness" className="wrap chapter question">
        <div>
          <h2>
            Can a chatbot replace a <em>missing parcel?</em>
          </h2>
        </div>
        <div>
          <p className="lead">
            It can write a sympathetic reply. It still needs to find the order, check the carrier and
            know who can approve a replacement.
          </p>
          <p>
            An <strong>agent harness</strong> is the software around an AI model that coordinates those
            steps. It gives the model access to the right tools, keeps the facts together and sets limits
            on what it can do.
          </p>
        </div>
      </section>
      <figure className="circuit wrap">
        <figcaption>
          <strong>Order 482</strong> <span>Illustrative checks</span>
        </figcaption>
        <ol>
          {(
            [
              [Database, "Tools", "Check the carrier", "Parcel delayed"],
              [NotebookTabs, "Memory", "Keep the new date", "Due tomorrow"],
              [ShieldCheck, "Permissions", "Check the policy", "Draft only"],
              [FileCheck2, "Verification", "Match the evidence", "Ready for review"],
            ] as const
          ).map(([Icon, name, task, fact]) => (
            <li key={name}>
              <Icon />
              <strong>{name}</strong>
              <span>{task}</span>
              <b>{fact}</b>
            </li>
          ))}
        </ol>
      </figure>
      <section className="forest" id="simulation">
        <div className="wrap">
          <div className="studioIntro">
            <h2>Follow the request.</h2>
            <p>Illustrative simulation · Fictional data</p>
          </div>
          <Simulator />
          <TextLink href="/agent-harnesses/#architecture">See how the parts connect</TextLink>
        </div>
      </section>
      <section className="wrap practice chapter">
        <h2>
          Beyond <em>the model.</em>
        </h2>
        <p className="lead">
          Sometimes the right tool is a simpler application, a reliable API or a better way to share
          data.
        </p>
        <div className="serviceLinks">
          {services.map((s) => (
            <a key={s.title} href={"/capabilities/?service=" + encodeURIComponent(s.title)}>
              {s.title}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <section className="wrap together">
        <div>
          <h2>
            How we could <em>work together.</em>
          </h2>
          <p>
            Start with a task your team knows well. Agree on what success looks like, then test a small
            working version together.
          </p>
          <TextLink href="/approach/">Explore the proposed approach</TextLink>
        </div>
        <ol>
          {phases.map(([name, description], i) => (
            <li key={name}>
              <a href={"/approach/#phase-" + i}>
                <strong>{name}</strong>
                <span>{description}</span>
                <ArrowUpRight size={18} />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
