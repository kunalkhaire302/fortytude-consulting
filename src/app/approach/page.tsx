import { Intro, Closing, Kicker } from "@/components/shared";
import { Process } from "@/components/Process";
import { meta } from "@/meta";
export const metadata = meta(
  "/approach/",
  "Approach",
  "See a proposed five-phase consulting engagement, from defining requirements with your team to testing, release and ongoing support.",
);
export default function Approach() {
  return (
    <>
      <Intro label="Approach" title="From a question to a working system.">
        A proposed engagement in five phases. Your team brings real examples and decides what success
        looks like. We turn those decisions into software you can test.
      </Intro>
      <section className="wrap ruled section">
        <Kicker>Project path</Kicker>
        <h2>How we could collaborate.</h2>
        <Process full />
      </section>
      <Closing title="Let’s start with the problem." />
    </>
  );
}
