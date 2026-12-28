import Link from "next/link";
import { ArrowUpRight, Gamepad2, Lightbulb, MapPin, Plane } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { contact } from "@/lib/projects";

const stack = ["React.js", "Next.js", "Node.js", "JavaScript", "MongoDB", "Express.js"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy}>
                {stack.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item}
                    <i>✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <section id="projects" className="section container" aria-labelledby="projects-title">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow mono">01 / Selected work</p>
            <h2 id="projects-title">
              Ideas made <em>real.</em>
            </h2>
          </div>
          <p>A collection of platforms for learning, hiring, and everyday operations. Explore each project to see how it works.</p>
        </div>
        <ProjectGrid />
        <div className="section-end">
          <Link className="text-link" href="/projects">
            Open the project index <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section id="about" className="section about-section" aria-labelledby="about-title">
        <div className="container">
          <p className="eyebrow mono">02 / About me</p>
          <div className="about-grid">
            <div data-reveal>
              <h2 id="about-title">
                Curious by nature.
                <br />
                <em>Driven by code.</em>
              </h2>
              <div className="about-location mono">
                <MapPin size={16} aria-hidden="true" /> Lahore, Pakistan
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <p className="about-lead">
                I’m Bisma Javed, a software engineer from Lahore, Pakistan. I’m currently working at Wateen Telecom Limited, where I turn ideas into reality through code.
              </p>
              <p>
                I fell in love with programming, and along the way I’ve gained valuable knowledge—though there’s always more to explore. My passion lies in developing innovative web technologies and digital products, and I’m always eager to dive into new challenges.
              </p>
              <p>I love building applications with modern JavaScript libraries and frameworks, including React.js, Next.js, and Node.js.</p>
              <a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer">
                Find me on GitHub <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="about-bottom" data-reveal>
            <blockquote>
              <p>“Always strive to create something impactful and meaningful!”</p>
              <footer>— Bisma</footer>
            </blockquote>
            <div className="interests">
              <p className="mono">Beyond coding</p>
              <ul>
                <li>
                  <Gamepad2 size={20} aria-hidden="true" /> Playing games
                </li>
                <li>
                  <Lightbulb size={20} aria-hidden="true" /> Exploring new ideas
                </li>
                <li>
                  <Plane size={20} aria-hidden="true" /> Traveling to new places
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
