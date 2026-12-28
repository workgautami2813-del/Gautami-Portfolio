import { projects } from "../data/content";
import { SITE } from "../data/seo";

export const dynamic = "force-static";

export default function sitemap() {
  return ["/", ...projects.map((p) => `/work/${p.slug}/`)].map((path) => ({ url: `${SITE}${path}` }));
}
