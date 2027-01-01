import { Suspense } from "react";
import { services } from "@/content";
import { Catalogue } from "@/components/Catalogue";
import { meta } from "@/meta";
import { TextLink } from "@/components/shared";
export const metadata = meta(
  "/capabilities/",
  "Capabilities",
  "Explore custom software, agent harnesses, AI integrations, web and mobile development, APIs and automation through six example projects.",
);
export default function Capabilities() {
  return (
    <div className="wrap catalogue">
      <h1>
        What we <em>build.</em>
      </h1>
      <Suspense
        fallback={
          <div className="pending" role="status">
            <span>Opening the service index…</span>
            <noscript>
              {services.map((s) => (
                <div key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.build}</p>
                </div>
              ))}
            </noscript>
          </div>
        }
      >
        <Catalogue />
      </Suspense>
      <div className="catEnd">
        <p>Not sure which service fits?</p>
        <TextLink href="/approach/">See how we define a project</TextLink>
      </div>
    </div>
  );
}
