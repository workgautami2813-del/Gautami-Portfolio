import { Inter_Tight, Geist_Mono } from "next/font/google";
import Header from "../components/Header";
import Contact from "../components/Contact";
import Reveal from "../components/Reveal";
import HoverSounds from "../components/HoverSounds";
import { profile } from "../data/content";
import "./globals.css";

// Inter Tight stands in for GT Standard, which needs a paid licence.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata = {
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description: "Gautami Kharwar, Senior Product Designer for AI products and e-commerce. 8+ years, based in India.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Header />
        <Reveal />
        <HoverSounds />
        {children}
        <div className="wrap">
          <Contact />
          <footer className="foot">
            <span>© 2026 {profile.name}</span>
            <span>{profile.location}</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
