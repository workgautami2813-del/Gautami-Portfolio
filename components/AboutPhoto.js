const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function AboutPhoto() {
  return (
    <figure className="polaroid" tabIndex={0} aria-label="Photo of Gautami. Hover or tap to flip it, then select the character to open the resume.">
      <div className="pol-in">
        <div className="pol-face">
          <div className="pol-img"><img src={`${base}/config.jpg`} alt="Gautami at Config, wearing a Config badge, in front of a large Figma logo" width="496" height="620" loading="lazy" /></div>
          <figcaption>Me, at my first ever Config event</figcaption>
        </div>
        <div className="pol-face pol-back">
          <div className="pol-img pol-px">
            <a className="pol-hi" href={`${base}/Gautami-Kharwar-Resume.pdf?v=2`} target="_blank" rel="noopener noreferrer" aria-label="Say hi and open Gautami's resume">
              <img src={`${base}/avatar.webp`} alt="" width="734" height="900" loading="lazy" />
              <span className="pol-wave" aria-hidden="true">👋</span>
              <span className="pol-tip" aria-hidden="true">Hi! Open my resume ↗</span>
            </a>
          </div>
          <p>Me, pixel edition</p>
        </div>
      </div>
    </figure>
  );
}
