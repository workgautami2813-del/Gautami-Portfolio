import Link from "next/link";
import Greeting from "../components/Greeting";
import CareerSteps from "../components/CareerSteps";
import Kit from "../components/Kit";
import AboutPhoto from "../components/AboutPhoto";
import WorkStack from "../components/WorkStack";
import ProcessFlow from "../components/ProcessFlow";
import Journey from "../components/Journey";
import { profile, highlights, projects, experience } from "../data/content";

export default function Home() {
  return (
    <main className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <Greeting />
        <h1 id="hero-title">I&apos;m Gautami. A Senior Product Designer who makes complex things feel simple, designs <em>AI products</em> and online stores, and stays until they ship.</h1>
        <p className="lede">
          8+ years across SaaS, e-commerce, hospitality tech and games. Right now I&apos;m the sole designer at Apycue,
          building an AI-agent platform that helps hotels win direct bookings and rely less on OTAs.
        </p>
        <div className="hero-actions">
          <Link className="hero-primary" href="/work/apycue/">See the Apycue case study <span aria-hidden="true">→</span></Link>
          <a className="hero-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
        <p className="hero-status"><span className="dot" aria-hidden="true" />{profile.availability}</p>
        <div className="proof" aria-label="Highlights">
          {highlights.map((h) => (
            <div key={h.label}><b>{h.value}</b><span>{h.label}</span></div>
          ))}
        </div>
      </section>

      <ProcessFlow />
      <Journey />

      <section className="block" id="work" aria-labelledby="work-title">
        <div className="head">
          <h2 id="work-title">Selected work</h2>
          <p>Four projects that show how I think: the problem, the decisions, and what changed.</p>
        </div>
        <WorkStack projects={projects.filter((p) => !p.hidden)} />
        <div className="earlier">
          <div className="ico" aria-hidden="true">2D</div>
          <div>
            <h3>Earlier: game UI and mobile apps</h3>
            <p>Game UI, 2D assets and interaction flows for casual games at 3WP Infosystem, and client mobile apps at Aspirebit Technolab.</p>
          </div>
          <span className="label">2018 – 2020</span>
        </div>
      </section>

      <section className="block" id="experience" aria-labelledby="xp-title">
        <div className="head"><h2 id="xp-title">Experience</h2><p>Five roles over 8+ years, all hands-on design.</p></div>
        <CareerSteps items={experience} />
      </section>

      <section className="block" id="about" aria-labelledby="about-title">
        <div className="head"><h2 id="about-title">About</h2></div>
        <div className="me">
          <div>
            <p className="me-lead">I&apos;m Gautami: a maker at heart, a problem solver by instinct, and someone who cares about the smallest details.</p>
            <p>I was the kid always making something: posters, patterns, little things for home. It took me years to see that what I loved was the problem behind each one. I had been designing all along.</p>
            <p>I went on to study computer engineering, but the designer in me never went quiet. While I learned how things are built, I kept wondering how they could feel easier for the people using them. So in 2018 I followed that pull into design, and solving problems has been my favourite part ever since.</p>
            <p>Today I bring that same curiosity to teams building complex products. I take the work from discovery and user flows to polished UI, so the product feels simple to use. Then I stay close to developers until it ships, with clear specs, build reviews and UX fixes before release.</p>
            <p>I use Claude and the Figma MCP to explore ideas and generate starting screens, then make the design decisions myself. I also mentor junior designers and help set team design standards.</p>
            <p className="me-quote">{profile.quote}</p>
          </div>
          <AboutPhoto />
        </div>
        <Kit />
      </section>
    </main>
  );
}
