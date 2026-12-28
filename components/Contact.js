import BigWord from "./BigWord";
import HeroTrail from "./HeroTrail";
import { profile } from "../data/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Contact() {
  return (
    <footer className="bigfoot" id="contact">
      <HeroTrail skip=".bigword" />
      <div className="wrap">
        <div className="foot-links">
          <nav aria-label="Contact">
            <img className="logo" src={`${base}/g-logo.svg`} alt="" width="22" height="21" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`${base}/Gautami-Kharwar-Resume.pdf?v=2`} target="_blank" rel="noopener noreferrer">Resume ↗</a>
          </nav>
          <span>© 2026 {profile.name}</span>
        </div>
        <BigWord text="let’s talk" />
      </div>
    </footer>
  );
}
