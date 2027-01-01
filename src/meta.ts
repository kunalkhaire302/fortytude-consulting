import type { Metadata } from "next";
export const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:4173");
export function meta(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: "Fortytude Consulting",
      title,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: "/images/social.png",
          width: 1200,
          height: 630,
          alt: "Fortytude Consulting above an illustrated viaduct crossing a mountain valley",
        },
      ],
    },
  };
}
