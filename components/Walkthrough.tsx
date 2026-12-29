"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { Feature, ProjectImage } from "@/lib/projects";

type Step = Feature & { images: ProjectImage[] };

function Shot({ image, onOpen }: { image: ProjectImage; onOpen: (el: HTMLButtonElement) => void }) {
  return (
    <button
      type="button"
      className="walkthrough-shot"
      onClick={(event) => onOpen(event.currentTarget)}
      aria-label={`Enlarge image: ${image.alt}`}
    >
      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
      <span className="gallery-expand">
        <Expand size={18} aria-hidden="true" />
      </span>
    </button>
  );
}

function groupSteps(steps: Step[]) {
  const groups: { phase: string; steps: { step: Step; index: number }[] }[] = [];
  steps.forEach((step, index) => {
    const phase = step.phase ?? "";
    const current = groups[groups.length - 1];
    if (!current || current.phase !== phase) groups.push({ phase, steps: [{ step, index }] });
    else current.steps.push({ step, index });
  });
  return groups;
}

export function Walkthrough({ features }: { features: Feature[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const steps = features.filter((feature): feature is Step => Boolean(feature.images?.length));
  const images = steps.flatMap((step) => step.images);
  const groups = groupSteps(steps);

  function open(src: string, el: HTMLButtonElement) {
    const next = images.findIndex((image) => image.src === src);
    if (next < 0) return;
    trigger.current = el;
    setIndex(next);
    dialog.current?.showModal();
  }

  function step(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  if (!steps.length) return null;
  const current = images[index];

  return (
    <section className="walkthrough" aria-labelledby="walkthrough-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow mono">Step by step</p>
          <h2 id="walkthrough-title">
            Product <em>flow.</em>
          </h2>
        </div>
      </div>
      {groups.map((group) => (
        <div className="walkthrough-group" key={group.phase || "steps"}>
          {group.phase ? <p className="walkthrough-phase mono">{group.phase}</p> : null}
          <ol className="walkthrough-list">
            {group.steps.map(({ step: feature, index: stepIndex }) => {
              const image = feature.images[0];
              return (
                <li className="walkthrough-step" data-reveal key={feature.title}>
                  <div className="walkthrough-copy">
                    <span className="feature-number mono">{String(stepIndex + 1).padStart(2, "0")}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                  <Shot image={image} onOpen={(el) => open(image.src, el)} />
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Enlarged project image"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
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
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enlarged image">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox-image">
            <Image src={current.src} alt={current.alt} fill sizes="95vw" />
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
    </section>
  );
}
