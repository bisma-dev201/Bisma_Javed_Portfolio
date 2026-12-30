import Image from "next/image";
import type { Project } from "@/lib/projects/types";

type Props = {
  project: Pick<Project, "shortTitle" | "theme" | "cover" | "coverFit">;
  priority?: boolean;
  large?: boolean;
};

export function ProjectVisual({ project, priority = false, large = false }: Props) {
  return (
    <div className={`project-visual theme-${project.theme}${large ? " visual-large" : ""}`}>
      {project.cover ? (
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true"><span /><span /><span /><small>{project.shortTitle}</small></div>
          <div
            className={`browser-image${project.coverFit ? " browser-image-fit" : ""}`}
            style={project.coverFit ? { aspectRatio: project.coverFit } : undefined}
          >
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
