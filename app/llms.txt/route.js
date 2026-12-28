import { profile, projects } from "../../data/content";
import { SITE } from "../../data/seo";

export const dynamic = "force-static";

// A short plain-text summary of the site for AI tools.
export function GET() {
  const text = [
    `# ${profile.name}`,
    "",
    `> ${profile.title} in ${profile.location}, with 8+ years of designing AI, SaaS and e-commerce products.`,
    "",
    "## Case studies",
    ...projects.map((p) => `- [${p.title}](${SITE}/work/${p.slug}/): ${p.intro}`),
    "",
    "## Contact",
    `- [LinkedIn](${profile.linkedin})`,
    `- [Resume](${SITE}/Gautami-Kharwar-Resume.pdf)`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
