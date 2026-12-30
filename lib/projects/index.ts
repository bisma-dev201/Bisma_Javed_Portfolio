import { projectList } from "@/content/projects";
import { withDefaults } from "./helpers";
import { categories, type Project, type ProjectCardData } from "./types";

export * from "./types";
export { projectImages } from "./helpers";

export const projects: Project[] = projectList.map(withDefaults);

const projectsBySlug = new Map(projects.map((project, index) => [project.slug, { project, index }]));

export function getProject(slug: string): Project | undefined {
  return projectsBySlug.get(slug)?.project;
}

/** Position and neighbors of a project. Navigation wraps around at both ends. */
export function getProjectPosition(slug: string) {
  const index = projectsBySlug.get(slug)?.index ?? 0;
  const count = projects.length;
  return {
    number: index + 1,
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}

export const projectCards: ProjectCardData[] = projects.map(
  ({ slug, title, shortTitle, category, summary, theme, cover, coverFit }, index) => ({
    slug,
    title,
    shortTitle,
    category,
    summary,
    theme,
    cover,
    coverFit,
    number: index + 1,
  }),
);

export const projectFilters = [
  { value: "All", label: "All projects", count: projects.length },
  ...categories.map((category) => ({
    value: category,
    label: category,
    count: projects.filter((project) => project.category === category).length,
  })),
];
