import { Suspense } from "react";
import { Inquiry, PrefilledInquiry } from "@/components/Inquiry";
import { Kicker } from "@/components/shared";
import { meta } from "@/meta";
export const metadata = meta(
  "/contact/",
  "Contact",
  "Outline your software or AI project in a local demonstration of the consultation form.",
);
export default function Contact() {
  return (
    <div className="wrap contact section">
      <div>
        <Kicker>Contact</Kicker>
        <h1>Discuss your project.</h1>
        <p className="lead">
          Tell us what your team is trying to do and what’s getting in the way. A rough outline is
          enough.
        </p>
      </div>
      <Suspense fallback={<Inquiry />}>
        <PrefilledInquiry />
      </Suspense>
    </div>
  );
}
