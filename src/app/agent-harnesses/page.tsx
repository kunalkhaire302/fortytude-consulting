import { Explorer, Workflows } from "@/components/Explorer";
import { TextLink } from "@/components/shared";
import { meta } from "@/meta";
export const metadata = meta(
  "/agent-harnesses/",
  "Agent Harnesses",
  "Follow a request through an AI model, business software, permission checks and human review. Inspect technical details at each step.",
);
export default function Harnesses() {
  return (
    <>
      <div className="wrap lesson">
        <h1>
          What’s an <em>agent harness?</em>
        </h1>
        <p className="lead">
          It’s the software around an AI model that lets it use tools, remember relevant facts and follow
          your rules. Select a step to see how a support request moves through the system.
        </p>
        <Explorer />
        <details className="plain">
          <summary>Read the whole path in plain language</summary>
          <p>
            A model can propose a reply, but it cannot tell where a parcel is on its own. The coordinator
            takes its proposed lookup, checks permissions and calls the carrier. Task memory keeps the
            result with the right order. Verification compares the draft with the evidence. A specialist
            approves or edits it before the system sends a reply.
          </p>
        </details>
        <TextLink href="/#simulation">Run the support example</TextLink>
      </div>
      <section className="sage">
        <div className="wrap chapter">
          <h2>
            Where else could this <em>help?</em>
          </h2>
          <p>Explore four illustrative workflows.</p>
          <Workflows />
          <TextLink href="/approach/">How a project could unfold</TextLink>
        </div>
      </section>
    </>
  );
}
