import Link from "next/link";
import Greeting from "../components/Greeting";
import CareerSteps from "../components/CareerSteps";
import Kit from "../components/Kit";
import AboutPhoto from "../components/AboutPhoto";
import WorkStack from "../components/WorkStack";
import HowIWork from "../components/HowIWork";
import { profile, highlights, projects, experience } from "../data/content";

export default function Home() {
  return (
    <main className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <Greeting />
        <h1 id="hero-title"><span>AI makes it fast.</span> <em>I make it clear.</em></h1>
        <p className="lede">I&apos;m Gautami, a Senior Product Designer for AI products and online stores.</p>
        <div className="hero-actions">
          <Link className="hero-primary" href="/#work">See my work <span aria-hidden="true">→</span></Link>
          <a className="hero-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
        <p className="hero-status"><span className="dot" aria-hidden="true" />{profile.availability}</p>
        <div className="proof" aria-label="Highlights">
          {highlights.map((h) => (
            <div key={h.label}><b>{h.value}</b><span>{h.label}</span></div>
          ))}
        </div>
      </section>

      <HowIWork />

      <section className="block" id="work" aria-labelledby="work-title">
        <div className="head">
          <h2 id="work-title">Work I&apos;m proud of</h2>
          <p>Four projects. Each shows the problem, my choices and the result.</p>
        </div>
        <WorkStack projects={projects.filter((p) => !p.hidden)} />
        <div className="earlier">
          <div className="ico" aria-hidden="true">2D</div>
          <div>
            <h3>Where I started: games and apps</h3>
            <p>I designed game screens and 2D art at 3WP Infosystem, and mobile apps at Aspirebit Technolab.</p>
          </div>
          <span className="label">2018 – 2020</span>
        </div>
      </section>

      <section className="block" id="experience" aria-labelledby="xp-title">
        <div className="head"><h2 id="xp-title">Experience</h2><p>Five roles in 8+ years, one step at a time. Always hands-on.</p></div>
        <CareerSteps items={experience} />
      </section>

      <section className="block" id="about" aria-labelledby="about-title">
        <div className="head"><h2 id="about-title">About</h2></div>
        <div className="me">
          <div>
            <p className="me-lead">I&apos;m Gautami: a maker at heart, a problem solver by instinct, and someone who cares about the smallest details.</p>
            <p>I was the kid always making something: posters, patterns, little things for home. It took me years to see that what I loved was the problem behind each one. I had been designing all along.</p>
            <p>Then I studied computer engineering, but the designer in me stayed loud. While learning how things are built, I kept asking how they could be easier to use. In 2018, I moved into design. Solving problems is still my favourite part.</p>
            <p>Today I help teams make complex products simple. I go from early questions and user flows to the final screens. Then I work with developers until it ships.</p>
            <p>I use Claude and the Figma MCP to try ideas and make first drafts. The final design choices are mine. I also mentor junior designers and help set team standards.</p>
            <p className="me-quote">{profile.quote}</p>
          </div>
          <AboutPhoto />
        </div>
      </section>

      <section className="block" id="skills" aria-labelledby="skills-title">
        <div className="head"><h2 id="skills-title">My toolbox</h2></div>
        <Kit />
      </section>

    </main>
  );
}
