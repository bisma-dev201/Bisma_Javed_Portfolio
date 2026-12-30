"use client";

import type { CSSProperties } from "react";
import { pad } from "@/lib/format";
import type { AspectRatio, ProjectImage } from "@/lib/projects/types";
import { Thumbnail, useLightbox } from "./Lightbox";

export function Gallery({ images, ratio }: { images: ProjectImage[]; ratio?: AspectRatio }) {
  const { open, lightbox } = useLightbox(images);

  if (!images.length) return null;
  const mixed = images.some((image) => image.ratio);

  return (
    <section className="gallery-section" aria-labelledby="gallery-title">
      <div className="gallery-heading">
        <h2 id="gallery-title">Project <em>gallery.</em></h2>
        <span className="mono">{pad(images.length)} {images.length === 1 ? "image" : "images"}</span>
      </div>
      <div
        className={`gallery-grid${mixed ? " gallery-grid-mixed" : ""}`}
        style={ratio ? ({ "--gallery-ratio": ratio } as CSSProperties) : undefined}
      >
        {images.map((image, i) => (
          <Thumbnail key={image.src} image={image} index={i} className="gallery-item" onOpen={open} />
        ))}
      </div>
      {lightbox}
    </section>
  );
}
