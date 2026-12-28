import { profile } from "./content";

// Change this if the site moves to a new address.
export const SITE = "https://workgautami2813-del.github.io/Gautami-Portfolio";

const image = { url: `${SITE}/og.png`, width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` };

// Title, description, canonical address and share preview for one page.
export function pageMeta({ path, title, description, type = "website" }) {
  return {
    description,
    alternates: { canonical: `${SITE}${path}` },
    openGraph: { type, url: `${SITE}${path}`, title, description, siteName: profile.name, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

// Structured data: tells search and AI tools who this site is about.
export const person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: profile.name,
  jobTitle: profile.title,
  url: `${SITE}/`,
  image: `${SITE}/config.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
  sameAs: [profile.linkedin],
  knowsAbout: ["Product design", "UX design", "AI product design", "E-commerce design", "SaaS design", "Design systems"],
};

export const jsonLd = (data) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
