import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Header from "../components/Header";
import Contact from "../components/Contact";
import Reveal from "../components/Reveal";
import HoverSounds from "../components/HoverSounds";
import { profile } from "../data/content";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata = {
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description: "Gautami Kharwar, Senior Product Designer for AI products and e-commerce. 8+ years, based in India.",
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
