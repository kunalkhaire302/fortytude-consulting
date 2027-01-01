import { origin } from "@/meta";
import { links } from "@/content";
export default function sitemap() {
  return ["/", ...links.map((item) => item[0])].map((path) => ({ url: origin + path }));
}
export const dynamic = "force-static";
