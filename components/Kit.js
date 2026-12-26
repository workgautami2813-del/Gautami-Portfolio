import DoBoard from "./DoBoard";
import { skills } from "../data/content";

// Two-letter tile for each tool.
const SHORT = { Figma: "Fg", FigJam: "Fj", "Figma MCP": "Mc", Claude: "Cl", "Claude Code": "Cc", Hotjar: "Hj" };
// Each tool's own colour, shown on hover.
const COLOR = { Figma: "#f24e1e", FigJam: "#9747ff", "Figma MCP": "#0d99ff", Claude: "#d97757", "Claude Code": "#c15f3c", Hotjar: "#fd3a5c" };
// Small line under each education entry.
const NOTES = ["2014 – 2018", "Certificate · Coursera"];

export default function Kit() {
  const [does, tools, education] = Object.entries(skills);

  return (
    <div className="kit">
      <DoBoard title={does[0]} groups={does[1]} />

      <article className="kit-card kit-tools">
        <h3>{tools[0]}</h3>
        <ul>
          {tools[1].map((s) => (
            <li key={s} style={{ "--tool": COLOR[s] }}><b aria-hidden="true">{SHORT[s] || s.slice(0, 2)}</b>{s}</li>
          ))}
        </ul>
      </article>

      {education[1].map((s, i) => {
        const [title, ...school] = s.split(", ");
        return (
          <article className="kit-card kit-edu" key={s}>
            <h3>{i === 0 ? education[0] : "Certification"}</h3>
            <p>{title}</p>
            <span>{[school.join(", "), NOTES[i]].filter(Boolean).join(" · ")}</span>
          </article>
        );
      })}
    </div>
  );
}
