import { projectCards, projectFilters } from "@/lib/projects";
import { ProjectGridClient } from "./ProjectGridClient";

/** Server wrapper that sends only card data to the browser. */
export function ProjectGrid() {
  return <ProjectGridClient projects={projectCards} filters={projectFilters} />;
}
