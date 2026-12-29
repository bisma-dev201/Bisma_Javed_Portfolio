"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, projects, type Category, type Project } from "@/lib/projects";

export function ProjectVisual({ project, priority = false, large = false }: { project: Project; priority?: boolean; large?: boolean }) {
  return (
    <div className={`project-visual theme-${project.theme} ${large ? "visual-large" : ""}`}>
      {project.cover ? (
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true"><span /><span /><span /><small>{project.shortTitle}</small></div>
          <div className={`browser-image${project.slug === "alfalah" ? " browser-image-fit" : ""}`}>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority={priority}
              sizes={large ? "(max-width: 800px) 100vw, 1200px" : "(max-width: 800px) 100vw, 50vw"}
            />
          </div>
        </div>
      ) : (
        <div className="abstract-cover" aria-hidden="true">
          <div className="abstract-shapes"><span /><span /><span /></div>
          <strong>{project.shortTitle}</strong>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  function move(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tx", `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`);
    el.style.setProperty("--ty", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
  }
  return (
    <article
      className="project-card"
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--tx", "0deg");
        e.currentTarget.style.setProperty("--ty", "0deg");
      }}
    >
      <Link href={`/projects/${project.slug}`} className="project-link">
        <div className="card-visual">
          <ProjectVisual project={project} />
          <span className="card-arrow"><ArrowUpRight size={23} aria-hidden="true" /></span>
        </div>
        <div className="card-meta mono">
          <span>{String(index + 1).padStart(2, "0")} / {project.category}</span>
          <span>View case study</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </Link>
    </article>
  );
}

export function ProjectGrid() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="filter-row">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {(["All", ...categories] as const).map((category) => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category === "All" ? "All projects" : category}
              <span>{category === "All" ? projects.length : projects.filter((p) => p.category === category).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">Showing {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="project-grid" key={filter}>
        {visible.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}
      </div>
    </>
  );
}
