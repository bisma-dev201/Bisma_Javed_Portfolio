import type { AspectRatio, ProjectImage, ProjectInput } from "./types";

const IMAGE_EXTENSION = /\.(webp|png|jpe?g|avif|gif)$/i;

/**
 * References a screenshot in `public/projects`.
 * `img("demo/home", "...")` points to `public/projects/demo/home.webp`.
 * Include an extension for other formats: `img("demo/home.png", "...")`.
 */
export function img(name: string, alt: string, ratio?: AspectRatio): ProjectImage {
  const file = IMAGE_EXTENSION.test(name) ? name : `${name}.webp`;
  return { src: `/projects/${file}`, alt, ...(ratio ? { ratio } : {}) };
}

/** Gives a project file type checking and autocompletion. */
export function defineProject(project: ProjectInput): ProjectInput {
  return project;
}
