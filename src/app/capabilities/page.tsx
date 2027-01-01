import { Intro, Closing, Kicker, TextLink } from "@/components/shared";
import { Catalogue } from "@/components/Explorer";
import { Suspense } from "react";
import { ServiceIndex } from "@/components/Explorer";
import { meta } from "@/meta";
export const metadata = meta(
  "/capabilities/",
  "Capabilities",
  "Explore custom software development, agent harness engineering, AI integration, web and mobile applications, backend APIs and workflow automation.",
);
export default function Capabilities() {
  return (
    <>
      <Intro label="Capabilities" title="Software built around your work.">
        Start with the part of your operation that slows people down. Explore six ways we could help,
        from a single integration to a complete application.
      </Intro>
      <section className="wrap split section ruled">
        <div>
          <Kicker>Service index</Kicker>
          <h2>What could we build?</h2>
          <p>All examples are illustrative.</p>
          <TextLink href="/approach/">How we work</TextLink>
        </div>
        <Suspense fallback={<ServiceIndex full />}>
          <Catalogue />
        </Suspense>
      </section>
      <Closing title="Have a project that spans services?" />
    </>
  );
}
