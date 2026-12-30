"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Code2, Database, PanelsTopLeft, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups, skills, type SkillGroup } from "@/content/skills";

const icons: Record<SkillGroup | "all", LucideIcon> = {
  all: PanelsTopLeft,
  frontend: Code2,
  backend: Database,
  tools: Wrench,
};

export function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = skillGroups[active];
  const visible = group.id === "all" ? skills : skills.filter((s) => s.group === group.id);

  function onKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % skillGroups.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + skillGroups.length) % skillGroups.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = skillGroups.length - 1;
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
            <p className="eyebrow mono">04 / Skills</p>
            <h2 id="skills-title">My <em>toolkit.</em></h2>
          </div>
          <p>From interface design to backend development, these are the skills behind the products I build.</p>
        </div>
        <div className="skill-tabs" role="tablist" aria-label="Skill categories">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.id];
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
