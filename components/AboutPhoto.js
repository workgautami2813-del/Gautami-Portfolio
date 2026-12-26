const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Pixel portrait, one letter per square: h hair, s skin, e eye, m mouth, w top, j jacket.
const FACE = [
  "................",
  ".....hhhhhh.....",
  "....hhhhhhhh....",
  "...hhhsssshhh...",
  "...hhsssssshh...",
  "..hhsssssssshh..",
  "..hhsesssseshh..",
  "..hhsssssssshh..",
  "..hhsssssssshh..",
  "..hhssmmmmsshh..",
  "..hhhssssssshh..",
  "..hhhhsssshhhh..",
  ".hhhhhwsswhhhhh.",
  ".hhjjhwwwwhjjhh.",
  ".hjjjjwwwwjjjjh.",
  ".jjjjjwwwwjjjjj.",
];
const INK = { h: "#3b241c", s: "#d9a07c", g: "#161716", e: "#161716", m: "#b0525c", w: "#fefcf6", j: "#4a4744" };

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
            <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
              {FACE.flatMap((row, y) => [...row].map((c, x) => INK[c] && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={INK[c]} />))}
              <g fill="none" stroke={INK.g} strokeWidth=".3">
                <rect x="4.15" y="5.3" width="2.9" height="2.3" rx=".4" />
                <rect x="8.95" y="5.3" width="2.9" height="2.3" rx=".4" />
                <path d="M7.05 6h1.9" />
              </g>
              <g className="pol-blink" fill={INK.s}><rect x="5" y="6" width="1" height="1" /><rect x="10" y="6" width="1" height="1" /></g>
            </svg>
          </div>
          <p>Also me, in fewer pixels</p>
        </div>
      </div>
    </figure>
  );
}
