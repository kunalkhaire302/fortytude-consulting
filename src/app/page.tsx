import { CTA, Closing, Kicker, TextLink } from "@/components/shared";
import { Assembly } from "@/components/Assembly";
import { Simulator } from "@/components/Simulator";
import { ServiceIndex } from "@/components/Explorer";
import { Process } from "@/components/Process";
import { ArrowDown, Check, Database, FileText, UserRound, Mail, Settings2, Search } from "lucide-react";
import { meta } from "@/meta";

export const metadata = meta(
  "/",
  "Fortytude Consulting | Software & AI Engineering",
  "Fortytude builds custom software and agent harnesses. See how AI models work with tools, business rules and human review.",
);
export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div className="heroCopy">
          <Kicker>Software &amp; AI engineering</Kicker>
          <h1>
            <span>Intelligence</span> <span>is only the</span>{" "}
            <span>
              beginning<i>.</i>
            </span>
          </h1>
          <p className="lead">
            Fortytude builds custom software and agent harnesses that turn AI models into dependable
            systems.
          </p>
          <div className="actions">
            <CTA />
            <TextLink href="/agent-harnesses/">Explore agent harnesses</TextLink>
          </div>
        </div>
        <Assembly />
        <a className="scroll mono" href="#harness">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
      </div>
      <section id="harness" className="wrap section split problem">
        <div>
          <Kicker>The role of a harness</Kicker>
          <h2>From an answer to an action.</h2>
          <p className="lead">
            A model can write a reply about a late delivery. To find out where the parcel is, it needs
            access to the carrier.
          </p>
          <p>
            An <strong>agent harness</strong> is the software around the model. It connects tools, keeps
            track of facts, enforces rules and checks the work.
          </p>
        </div>
        <div className="compare">
          <div>
            <span className="mono">Model alone</span>
            <div className="chain isolated">
              <Mail />
              <i />
              <span>Model</span>
              <i />
              <FileText />
            </div>
            <p>A plausible reply with no shipment data.</p>
          </div>
          <div>
            <span className="mono">Model with a harness</span>
            <div className="chain">
              <Mail />
              <i />
              <span>Model</span>
              <i />
              <Database />
              <i />
              <Check />
              <i />
              <UserRound />
            </div>
            <p>A draft based on tracking data, ready for review.</p>
          </div>
        </div>
      </section>
      <section className="dark section" id="simulation">
        <div className="wrap">
          <Kicker>Illustrative simulation</Kicker>
          <h2>Follow a support request.</h2>
          <p className="lead">
            Step through a late delivery query. No live agent or customer data is involved.
          </p>
          <Simulator />
          <TextLink href="/agent-harnesses/">Explore the architecture</TextLink>
        </div>
      </section>
      <section className="wrap section split outcomes">
        <div>
          <Kicker>Potential outcomes</Kicker>
          <h2>Where it helps.</h2>
        </div>
        <div>
          {(
            [
              [
                Settings2,
                "Less manual entry",
                "Move invoice details into a purchase ledger and leave exceptions for the finance team.",
              ],
              [
                Search,
                "Answers with evidence",
                "Search approved records and show the source alongside a suggested answer.",
              ],
              [
                UserRound,
                "Control over decisions",
                "Prepare a refund request automatically and require a person to approve the payment.",
              ],
            ] as const
          ).map(([Icon, title, body]) => (
            <div key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section split ruled">
        <div>
          <Kicker>Capabilities</Kicker>
          <h2>What we build.</h2>
          <TextLink href="/capabilities/">All capabilities</TextLink>
        </div>
        <ServiceIndex />
      </section>
      <section className="wrap section ruled">
        <Kicker>Proposed approach</Kicker>
        <h2>How we could work together.</h2>
        <Process />
        <TextLink href="/approach/">Explore the approach</TextLink>
      </section>
      <Closing />
    </>
  );
}
