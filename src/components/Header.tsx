"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { Menu, X } from "lucide-react";
import { links } from "@/content";
import { Brand, CTA } from "./shared";

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  function closeMenu() {
    if (disclosure.current) disclosure.current.open = false;
  }
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const resize = window.matchMedia("(min-width: 961px)");
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
    resize.addEventListener("change", closeMenu);
    window.addEventListener("popstate", closeMenu);
    return () => {
      document.removeEventListener("scroll", onScroll);
      resize.removeEventListener("change", closeMenu);
      window.removeEventListener("popstate", closeMenu);
    };
  }, []);
  return (
    <header
      className={scrolled ? "scrolled" : ""}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) closeMenu();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && disclosure.current?.open) {
          closeMenu();
          toggle.current?.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) closeMenu();
        }}
      >
        <Brand />
        <details className="disclosure" ref={disclosure}>
          <summary ref={toggle} className="toggle" aria-controls="menu">
            <span>
              Menu <Menu />
            </span>
            <span>
              Close <X />
            </span>
          </summary>
        </details>
        <nav aria-label="Main" id="menu">
          {links.map(([href, title]) => (
            <a
              key={href}
              aria-current={
                path.replace(/\/$/, "") === href.slice(0, -1)
                  ? "page"
                  : undefined
              }
              href={href}
            >
              {title}
            </a>
          ))}
          <CTA dark label="Discuss a project" />
        </nav>
      </div>
    </header>
  );
}
