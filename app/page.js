import Link from "next/link";
import Greeting from "../components/Greeting";
import CareerSteps from "../components/CareerSteps";
import Kit from "../components/Kit";
import WhatIDo from "../components/WhatIDo";
import AboutPhoto from "../components/AboutPhoto";
import WorkStack from "../components/WorkStack";
import HeroTrail from "../components/HeroTrail";
import ProcessFlow from "../components/ProcessFlow";
import { profile, projects, experience, skills } from "../data/content";

// Short facts for the top of the page: [label, line 1, line 2].
const FACTS = [
  ["Experience", "8+ years", "Web and mobile"],
  ["Online stores", "60+ designed", "Start to finish"],
  ["Projects led", "35+ projects", "Web and mobile"],
  ["AI workflow", "40–50% less", "Design time"],
];
import { SITE, person, jsonLd } from "../data/seo";

export default function Home() {
  return (
    <main className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@type": "ProfilePage", url: `${SITE}/`, mainEntity: person })} />
      <section className="intro" aria-labelledby="hero-title">
        <HeroTrail />
        <div className="wrap">
          <span className="intro-line" aria-hidden="true"><i /></span>
          <p className="intro-name">{profile.name}</p>
          <div className="intro-say">
            <Greeting />
            <h1 id="hero-title">
              <span>Senior Product Designer.</span> <span>AI makes it fast.</span> <span>I make it clear.</span>
            </h1>
            <p className="intro-status"><span className="dot" aria-hidden="true" />{profile.availability}</p>
          </div>
          <dl className="intro-facts">
            {FACTS.map(([label, first, second]) => (
              <div key={label}><dt>{label}</dt><dd>{first}<br />{second}</dd></div>
            ))}
          </dl>
          <Link className="intro-go" href="/#work">See my work <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <div className="wrap">
      <ProcessFlow home />

      <section className="block" id="work" aria-labelledby="work-title">
        <div className="head">
          <h2 id="work-title">Problems I&apos;ve solved</h2>
          <p>Four projects. Each shows the problem, my choices and the result.</p>
        </div>
        <WorkStack projects={projects.filter((p) => !p.hidden)} />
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

      <section className="block doing" id="skills" aria-labelledby="skills-title">
        <HeroTrail />
        <div className="head"><h2 id="skills-title">What I do</h2></div>
        <WhatIDo groups={Object.values(skills)[0]} />
      </section>

      <div className="block">
        <Kit />
      </div>

      </div>
    </main>
  );
}
