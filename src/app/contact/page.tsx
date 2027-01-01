import { Suspense } from "react";
import Image from "next/image";
import { PrefilledInquiry } from "@/components/Inquiry";
import { meta } from "@/meta";
export const metadata = meta(
  "/contact/",
  "Contact",
  "Prepare an editable project brief for a software consultation. This demonstration stays on your device.",
);
export default function Contact() {
  return (
    <div className="wrap contact">
      <div className="welcome">
        <h1>
          What’s on <em>your mind?</em>
        </h1>
        <p className="lead">
          Tell us about a task that takes too long or an idea you’d like to try. A rough outline is
          enough.
        </p>
        <Image alt="" width={900} height={600} src="/images/letter-900.webp" />
        <aside>
          <strong>Demo form</strong>
          <p>
            You can preview and copy your brief here. Nothing is sent to Fortytude or saved by this site.
          </p>
        </aside>
      </div>
      <Suspense
        fallback={
          <p role="status" className="pending">
            <span>Preparing your brief…</span>
            <noscript> Enable JavaScript to preview a brief on this device.</noscript>
          </p>
        }
      >
        <PrefilledInquiry />
      </Suspense>
    </div>
  );
}
