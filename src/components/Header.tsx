"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { Menu, X } from "lucide-react";
import { links } from "@/content";
import { Brand, CTA } from "./shared";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const close = () => setOpen(false);
    const resize = window.matchMedia("(min-width: 961px)");
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
    resize.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("scroll", onScroll);
      resize.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);
  return (
    <header
      className={scrolled ? "scrolled" : ""}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          ref={toggle}
          aria-expanded={open}
          aria-controls="menu"
          className="toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="menu" className={open ? "open" : ""}>
          {links.map(([href, title]) => (
            <a
              key={href}
              aria-current={path.replace(/\/$/, "") === href.slice(0, -1) ? "page" : undefined}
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
