import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
export function Brand({ reverse = false }) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/" aria-label="Fortytude Consulting home" className="brand">
      <Image
        src={"/brand/" + (reverse ? "reverse" : "primary") + ".svg"}
        alt="Fortytude Consulting"
        width={176}
        height={44}
        loading="eager"
      />
    </a>
  );
}
export function CTA({ label = "Discuss a project", service = "", current = false }) {
  return (
    <a
      href={"/contact/" + (service ? "?service=" + encodeURIComponent(service) : "")}
      aria-current={current ? "page" : undefined}
      className="cta"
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
export function number(n: number) {
  return String(n + 1).padStart(2, "0");
}
export function Span({ className = "" }) {
  return (
    <svg className={"span " + className} viewBox="0 0 400 90" aria-hidden="true">
      <path
        d="M0 8H400M0 13H400V88H390A40 60 0 0 0 310 88H290A40 60 0 0 0 210 88H190A40 60 0 0 0 110 88H90A40 60 0 0 0 10 88H0Z"
        fill="none"
        stroke="currentColor"
      />
      <path className="finish" stroke="var(--burn)" strokeWidth="3" d="M0 9H400" />
      <path d="M0 4H400" stroke="currentColor" strokeDasharray="1 3" strokeWidth="6" />
    </svg>
  );
}
