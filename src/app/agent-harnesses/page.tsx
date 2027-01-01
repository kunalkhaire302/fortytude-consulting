import { Intro, Closing, Kicker, TextLink, number } from "@/components/shared";
import { Explorer } from "@/components/Explorer";
import { examples } from "@/content";
import { meta } from "@/meta";
export const metadata = meta(
  "/agent-harnesses/",
  "Agent Harnesses",
  "Explore the software around an AI model. Learn how tools, memory, rules, orchestration and review support a real workflow.",
);
export default function Harnesses() {
  return (
    <>
      <Intro label="Agent harnesses" title="What surrounds the model?">
        An AI model can suggest a reply. An agent harness is the software that lets it look up facts,
        follow your rules and prepare a response someone can check.
      </Intro>
      <section className="wrap section ruled">
        <Kicker>System architecture</Kicker>
        <h2>Six parts of a working system.</h2>
        <p className="lead">
          Tools connect to your software. Memory holds facts for the task. Rules limit access,
          orchestration coordinates the steps, and verification catches problems before a person signs
          off.
        </p>
        <Explorer />
        <TextLink href="/#simulation">Try the support simulation</TextLink>
      </section>
      <section className="dark section">
        <div className="wrap split">
          <div>
            <Kicker>Illustrative workflows</Kicker>
            <h2>One pattern, different tasks.</h2>
          </div>
          <div className="examples">
            {examples.map(([title, body], i) => (
              <div key={title}>
                <span className="mono">{number(i)}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
            <TextLink href="/approach/">See the engineering approach</TextLink>
          </div>
        </div>
      </section>
      <Closing title="Which task could use a harness?" />
    </>
  );
}
