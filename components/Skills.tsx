"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Code2, Database, PanelsTopLeft, Wrench } from "lucide-react";

const groups = [
  {
    id: "all",
    label: "All skills",
    icon: PanelsTopLeft,
    description: "The technologies and tools I use to design, build, and ship web applications.",
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    description: "Languages, libraries, and frameworks for building interfaces on the web.",
  },
  {
    id: "backend",
    label: "Backend & data",
    icon: Database,
    description: "Server-side development and databases for storing and working with application data.",
  },
  {
    id: "tools",
    label: "Design & tools",
    icon: Wrench,
    description: "Tools for designing interfaces, collaborating, testing APIs, and managing code.",
  },
];

type Skill = { name: string; mark: string; group: string };

const skills: Skill[] = [
  { name: "HTML5", mark: "H5", group: "frontend" },
  { name: "CSS3", mark: "C3", group: "frontend" },
  { name: "JavaScript", mark: "JS", group: "frontend" },
  { name: "React.js", mark: "Re", group: "frontend" },
  { name: "Next.js", mark: "N", group: "frontend" },
  { name: "Vue.js", mark: "V", group: "frontend" },
  { name: "Tailwind CSS", mark: "Tw", group: "frontend" },
  { name: "Material UI", mark: "Mu", group: "frontend" },
  { name: "Bootstrap", mark: "B", group: "frontend" },
  { name: "Redux", mark: "Rx", group: "frontend" },
  { name: "Node.js", mark: "No", group: "backend" },
  { name: "Express.js", mark: "Ex", group: "backend" },
  { name: "MongoDB", mark: "Mg", group: "backend" },
  { name: "Mongoose", mark: "Ms", group: "backend" },
  { name: "PostgreSQL", mark: "Pg", group: "backend" },
  { name: "Figma", mark: "Fg", group: "tools" },
  { name: "Git", mark: "Gt", group: "tools" },
  { name: "GitHub", mark: "GH", group: "tools" },
  { name: "Visual Studio Code", mark: "VS", group: "tools" },
  { name: "Postman", mark: "Pm", group: "tools" },
  { name: "Slack", mark: "Sl", group: "tools" },
  { name: "Vercel", mark: "▲", group: "tools" },
];

export function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups[active];
  const visible = group.id === "all" ? skills : skills.filter((s) => s.group === group.id);

  function onKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + groups.length) % groups.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = groups.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="skills" className="section light-section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow mono">03 / Skills</p>
            <h2 id="skills-title">My <em>toolkit.</em></h2>
          </div>
          <p>From interface design to backend development, these are the skills behind the products I build.</p>
        </div>
        <div className="skill-tabs" role="tablist" aria-label="Skill categories">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <button
                key={g.id}
                ref={(el) => { tabs.current[i] = el; }}
                id={`skill-tab-${g.id}`}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls="skill-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <Icon size={17} aria-hidden="true" />{g.label}
              </button>
            );
          })}
        </div>
        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${group.id}`} tabIndex={0}>
          <p className="skill-description">{group.description}</p>
          <ul className="skill-grid" key={group.id}>
            {visible.map((skill, i) => (
              <li key={skill.name} style={{ animationDelay: `${i * 22}ms` }}>
                <span className="skill-mark mono" aria-hidden="true">{skill.mark}</span>
                <span>{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
