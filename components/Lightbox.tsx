"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { ProjectImage } from "@/lib/projects/types";

type OpenImage = (index: number, trigger: HTMLButtonElement) => void;

type ThumbnailProps = {
  image: ProjectImage;
  index: number;
  className: string;
  onOpen: OpenImage;
};

export function Thumbnail({ image, index, className, onOpen }: ThumbnailProps) {
  return (
    <button
      type="button"
      className={className}
      style={image.ratio ? { aspectRatio: image.ratio } : undefined}
      onClick={(event) => onOpen(index, event.currentTarget)}
      aria-label={`Enlarge image: ${image.alt}`}
    >
      <Image src={image.src} alt={image.alt} fill unoptimized={image.unoptimized} sizes="(max-width: 800px) 100vw, 50vw" />
      <span className="gallery-expand">
        <Expand size={18} aria-hidden="true" />
      </span>
    </button>
  );
}

/** Enlarged image viewer. Render `lightbox` once and pass `open` to each thumbnail. */
export function useLightbox(images: ProjectImage[]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);

  const open: OpenImage = (next, element) => {
    trigger.current = element;
    setIndex(next);
    dialog.current?.showModal();
  };

  function close() {
    dialog.current?.close();
  }

  function step(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  // The image list can shrink while content is edited in development.
  const current = images[index] ?? images[0];

  const lightbox = current ? (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Enlarged project image"
      onClose={() => trigger.current?.focus()}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-top">
          <span className="mono" aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button type="button" onClick={close} aria-label="Close enlarged image">
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="lightbox-image">
          <Image src={current.src} alt={current.alt} fill unoptimized={current.unoptimized} sizes="95vw" />
        </div>
        <div className="lightbox-bottom">
          <p>{current.alt}</p>
          {images.length > 1 ? (
            <div>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">
                <ArrowLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image">
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  ) : null;

  return { open, lightbox };
}
