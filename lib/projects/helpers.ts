import type { Project, ProjectImage, ProjectInput } from "./types";

export function withDefaults(project: ProjectInput): Project {
  const shortTitle = project.shortTitle ?? project.title;
  return {
    ...project,
    shortTitle,
    theme: project.theme ?? "lime",
    urlLabel: project.urlLabel ?? `Visit ${shortTitle}`,
    layout: project.layout ?? "gallery",
    features: project.features ?? [],
  };
}

/** Cover followed by feature images, without duplicates. */
export function projectImages(project: Pick<Project, "cover" | "features">): ProjectImage[] {
  const images = [...(project.cover ? [project.cover] : []), ...project.features.flatMap((feature) => feature.images ?? [])];
  const seen = new Set<string>();
  return images.filter((image) => {
    if (seen.has(image.src)) return false;
    seen.add(image.src);
    return true;
  });
}
