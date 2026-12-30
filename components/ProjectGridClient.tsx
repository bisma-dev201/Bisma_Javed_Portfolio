"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { pad } from "@/lib/format";
import type { ProjectCardData } from "@/lib/projects/types";
import { ProjectVisual } from "./ProjectVisual";

type Filter = { value: string; label: string; count: number };

function move(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--tx", `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`);
  el.style.setProperty("--ty", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
}

function reset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tx", "0deg");
  e.currentTarget.style.setProperty("--ty", "0deg");
}

function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <article className="project-card" onPointerMove={move} onPointerLeave={reset}>
      <Link href={`/projects/${project.slug}`} className="project-link">
        <div className="card-visual">
          <ProjectVisual project={project} />
          <span className="card-arrow"><ArrowUpRight size={23} aria-hidden="true" /></span>
        </div>
        <div className="card-meta mono">
          <span>{pad(project.number)} / {project.category}</span>
          <span>View case study</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </Link>
    </article>
  );
}

export function ProjectGridClient({ projects, filters }: { projects: ProjectCardData[]; filters: Filter[] }) {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="filter-row">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {filters.map(({ value, label, count }) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {label}
              <span>{count}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">Showing {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="project-grid" key={filter}>
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  );
}
