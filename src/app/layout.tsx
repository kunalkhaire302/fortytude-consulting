import type { Metadata } from "next";
import "@fontsource-variable/geist/index.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./site.css";
import "./sections.css";
import "./motion.css";
import { Header } from "@/components/Header";
import { Brand, CTA, Span } from "@/components/shared";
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
            <div className="invitation">
              <div>
                <h2>
                  What would you like <em>to build?</em>
                </h2>
                <CTA />
              </div>
              <Span />
            </div>
            <div className="foot">
              <div>
                <Brand />
                <p>Custom software and AI engineering.</p>
              </div>
              <nav aria-label="Footer">
                {links.map(([href, title]) => (
                  <a key={href} href={href}>
                    {title}
                  </a>
                ))}
              </nav>
              <small>© {new Date().getFullYear()} Fortytude Consulting</small>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
