"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";

export function Gallery({ images, wide = false }: { images: ProjectImage[]; wide?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);

  function open(i: number, el: HTMLButtonElement) {
    trigger.current = el;
    setIndex(i);
    dialog.current?.showModal();
  }
  function step(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  if (!images.length) return null;
  const current = images[index];

  return (
    <section className="gallery-section" aria-labelledby="gallery-title">
      <div className="gallery-heading">
        <h2 id="gallery-title">Project <em>gallery.</em></h2>
        <span className="mono">{String(images.length).padStart(2, "0")} {images.length === 1 ? "image" : "images"}</span>
      </div>
      <div className={`gallery-grid${wide ? " gallery-grid-wide" : ""}`}>
        {images.map((image, i) => (
          <button type="button" className={`gallery-item${image.tall ? " gallery-item-tall" : ""}`} key={image.src} onClick={(e) => open(i, e.currentTarget)} aria-label={`Enlarge image: ${image.alt}`}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
            <span className="gallery-expand"><Expand size={18} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Enlarged project image"
        onClose={() => trigger.current?.focus()}
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="lightbox-inner">
          <div className="lightbox-top">
            <span className="mono" aria-live="polite">{index + 1} / {images.length}</span>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enlarged image"><X aria-hidden="true" /></button>
          </div>
          <div className="lightbox-image">
            <Image src={current.src} alt={current.alt} fill sizes="95vw" />
          </div>
          <div className="lightbox-bottom">
            <p>{current.alt}</p>
            {images.length > 1 && (
              <div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image"><ArrowLeft aria-hidden="true" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next image"><ArrowRight aria-hidden="true" /></button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </section>
  );
}
