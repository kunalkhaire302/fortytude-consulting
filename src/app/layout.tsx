import type { Metadata } from "next";

import "@fontsource-variable/geist/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./site.css";
import { Header } from "@/components/Header";
import { Brand } from "@/components/shared";
import { links } from "@/content";
import { origin } from "@/meta";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Fortytude Consulting | Software & AI Engineering",
    template: "%s | Fortytude Consulting",
  },
  icons: { icon: "/brand/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Brand reverse />
                <p>Software engineering and AI consulting.</p>
              </div>
              <nav aria-label="Footer">
                {links.map(([href, title]) => (
                  <a key={href} href={href}>
                    {title}
                  </a>
                ))}
              </nav>
            </div>
            <small>© {new Date().getFullYear()} Fortytude Consulting</small>
          </div>
        </footer>
      </body>
    </html>
  );
}
