import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Header from "../components/Header";
import Contact from "../components/Contact";
import Reveal from "../components/Reveal";
import HoverSounds from "../components/HoverSounds";
import { profile } from "../data/content";
import { pageMeta } from "../data/seo";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata = {
  title: { default: `${profile.name} · ${profile.title}`, template: `%s · ${profile.name}` },
  ...pageMeta({
    path: "/",
    title: `${profile.name} · ${profile.title}`,
    description: "Gautami Kharwar is a Senior Product Designer in Surat, India, with 8+ years in AI products, SaaS and e-commerce. See case studies and resume.",
  }),
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <Header />
        <Reveal />
        <HoverSounds />
        {children}
        <Contact />
      </body>
    </html>
  );
}
