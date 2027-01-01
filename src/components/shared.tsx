import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export function Brand({ reverse = false }) {
  // Use a normal document request across static hosts with different Next segment paths.
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/" aria-label="Fortytude Consulting home" className="brand">
      <Image
        src={"/brand/" + (reverse ? "reverse" : "primary") + ".svg"}
        alt="Fortytude Consulting"
        width={167}
        height={42}
        loading="eager"
      />
    </a>
  );
}
export function CTA({ label = "Discuss your project", dark = false, service = "" }) {
  return (
    <a
      href={"/contact/" + (service ? "?service=" + encodeURIComponent(service) : "")}
      className={"cta" + (dark ? " black" : "")}
    >
      {label}
      <ArrowUpRight size={19} />
    </a>
  );
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="textLink">
      {children}
      <ArrowRight size={18} />
    </a>
  );
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mono kicker">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}
export function Intro({
  title,
  label,
  children,
}: {
  title: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap intro">
      <Kicker>{label}</Kicker>
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </div>
  );
}
export function Closing({ title = "Let’s build something that works beyond the demo." }) {
  return (
    <section className="closing">
      <div className="wrap">
        <h2>{title}</h2>
        <CTA dark />
      </div>
    </section>
  );
}
export function number(n: number) {
  return String(n + 1).padStart(2, "0");
}

