import { skills } from "../data/content";

// Each tool's own colour, shown on hover.
const COLOR = { Figma: "#f24e1e", FigJam: "#9747ff", "Figma MCP": "#0d99ff", Claude: "#d97757", "Claude Code": "#c15f3c", Hotjar: "#fd3a5c" };

const COLUMNS = [
  ["Education", [
    ["2014 – 2018", "B.E. Computer Engineering", "Gujarat Technological University", "I learned how things are built, and kept asking how they could be easier to use."],
    ["Certificate", "Google UX Design Foundations", "Coursera", "The basics of user experience design."],
  ]],
  ["Growth", [
    ["Event", "Config, my first one", "Figma’s design conference", "A chance to see where design and its tools are going."],
    ["2023 – 2025", "Mentoring designers", "Ayu Developers", "I guided junior designers and helped build design systems."],
  ]],
];

export default function Kit() {
  const [, tools] = Object.entries(skills);

  return (
    <div className="found">
      <div className="found-tools">
        <h3>Everyday toolkit</h3>
        <ul>
          {tools[1].map((s) => (
            <li key={s} style={{ "--tool": COLOR[s] }}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="head">
        <h2>Where it <em>started.</em></h2>
        <p>What I studied, and how I keep learning.</p>
      </div>

      <div className="found-cols">
        {COLUMNS.map(([column, rows]) => (
          <section key={column}>
            <h3>{column}</h3>
            {rows.map(([when, title, place, about]) => (
              <article key={title}>
                <span>{when}</span>
                <div>
                  <h4>{title}</h4>
                  <b>{place}</b>
                  <p>{about}</p>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
