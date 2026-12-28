import Link from "next/link";
import { notFound } from "next/navigation";
import ProcessFlow from "../../../components/ProcessFlow";
import Journey from "../../../components/Journey";
import { projects } from "../../../data/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.intro } : {};
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const parent = p.parent ? projects.find((x) => x.slug === p.parent) : null;
  const list = parent ? projects.filter((x) => x.parent === p.parent) : projects.filter((x) => !x.hidden);
  const at = list.findIndex((x) => x.slug === slug);
  const prev = list[at - 1];
  const next = list[at + 1];
  const backHref = parent ? `/work/${parent.slug}/` : "/#work";
  const backText = parent ? `← ${parent.cardTitle}` : "← All work";

  return (
    <main className="wrap case">
      <Link className="back" href={backHref}>{backText}</Link>

      <div className={`cover c-${p.color}`}>
        <div className="chips">{p.chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
        <h1>{p.title}</h1>
        <p>{p.intro}</p>
      </div>

      <div className="facts">
        {p.facts.map(([label, value]) => (
          <div key={label}><span className="label">{label}</span><span>{value}</span></div>
        ))}
      </div>

      {p.impact && (
        <div className="impact">
          {p.impact.map(([value, label]) => (
            <div key={label}><b>{value}</b><span>{label}</span></div>
          ))}
        </div>
      )}

      {p.sections.map((s, i) =>
        s.templates ? (
          <div className="work sub" key={i}>
            {s.templates.map((slug2) => {
              const t = projects.find((x) => x.slug === slug2);
              return (
                <Link key={t.slug} className={`card c-${t.color}`} href={`/work/${t.slug}/`}>
                  <div className="meta">
                    <div className="chips"><span className="chip">{t.tags}</span></div>
                    <h3>{t.cardTitle}</h3>
                    <p>{t.cardText}</p>
                    <span className="go">See all pages →</span>
                  </div>
                  <div className="art art-shot">
                    <img src={`${base}${t.cardImage.src}`} alt={t.cardImage.alt} width="1280" height="720" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : s.gallery ? (
          <div className="gallery" key={i}>
            {s.gallery.map((g) => (
              <figure className="screen" key={g.src}>
                <a href={`${base}${g.src}`} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${g.title}`}>
                  <img src={`${base}${g.src}`} alt={g.alt} width="1280" height="720" loading="lazy" />
                </a>
                <figcaption><b>{g.title}</b>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : s.shot ? (
          <div className="shot" key={i}><div><b>{s.shot[0]}</b>{s.shot[1]}</div></div>
        ) : (
          <div className="prose" key={i}>
            <h2>{s.heading}</h2>
            <div>
              {s.paragraphs?.map((t) => <p key={t}>{t}</p>)}
              {s.decisions && (
                <ol>
                  {s.decisions.map(([lead, rest]) => (
                    <li key={lead}><strong>{lead}</strong> {rest}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        )
      )}

      {slug === "apycue" && <ProcessFlow />}
      {slug === "booking-engine" && <Journey inCaseStudy />}

      <div className="next">
        {prev ? (
          <Link href={`/work/${prev.slug}/`}><span>Previous</span>← {prev.cardTitle}</Link>
        ) : (
          <Link href={backHref}><span>Back</span>{backText}</Link>
        )}
        {next ? (
          <Link href={`/work/${next.slug}/`} style={{ textAlign: "right" }}><span>Next case study</span>{next.cardTitle} →</Link>
        ) : (
          <Link href={backHref} style={{ textAlign: "right" }}><span>Back to</span>{parent ? parent.cardTitle : "All work"} →</Link>
        )}
      </div>
    </main>
  );
}
