import BigWord from "./BigWord";
import { profile } from "../data/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Contact() {
  return (
    <footer className="bigfoot" id="contact">
      <div className="wrap">
        <div className="foot-links">
          <nav aria-label="Contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`${base}/Gautami-Kharwar-Resume.pdf?v=2`} target="_blank" rel="noopener noreferrer">Resume ↗</a>
            <a href={profile.moreWork} target="_blank" rel="noopener noreferrer">More work ↗</a>
          </nav>
          <span>© 2026 {profile.name}</span>
        </div>
        <BigWord text="let’s talk" />
      </div>
    </footer>
  );
}
