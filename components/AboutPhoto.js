const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function AboutPhoto() {
  return (
    <figure className="polaroid" tabIndex={0} aria-label="Photo of Gautami. Hover or tap to flip it.">
      <div className="pol-in">
        <div className="pol-face">
          <div className="pol-img"><img src={`${base}/config.jpg`} alt="Gautami at Config, wearing a Config badge, in front of a large Figma logo" width="496" height="620" loading="lazy" /></div>
          <figcaption>Me, at my first ever Config event</figcaption>
        </div>
        <div className="pol-face pol-back" aria-hidden="true">
          <div className="pol-img pol-px">
            <img src={`${base}/avatar.webp`} alt="" width="734" height="900" loading="lazy" />
          </div>
          <p>Me, pixel edition</p>
        </div>
      </div>
    </figure>
  );
}
