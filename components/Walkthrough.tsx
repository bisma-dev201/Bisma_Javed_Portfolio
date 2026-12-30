"use client";

import { pad } from "@/lib/format";
import type { Feature } from "@/lib/projects/types";
import { Thumbnail, useLightbox } from "./Lightbox";

type Step = { feature: Feature; index: number; firstImage: number };

function groupSteps(features: Feature[]) {
  const groups: { phase: string; steps: Step[] }[] = [];
  let firstImage = 0;
  features.forEach((feature, index) => {
    const phase = feature.phase ?? "";
    const step = { feature, index, firstImage };
    firstImage += feature.images?.length ?? 0;
    const current = groups[groups.length - 1];
    if (current?.phase === phase) current.steps.push(step);
    else groups.push({ phase, steps: [step] });
  });
  return groups;
}

export function Walkthrough({ features }: { features: Feature[] }) {
  const { open, lightbox } = useLightbox(features.flatMap((feature) => feature.images ?? []));

  if (!features.length) return null;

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
      {groupSteps(features).map((group) => (
        <div className="walkthrough-group" key={group.steps[0].index}>
          {group.phase ? <p className="walkthrough-phase mono">{group.phase}</p> : null}
          <ol className="walkthrough-list">
            {group.steps.map(({ feature, index, firstImage }) => (
              <li className="walkthrough-step" data-reveal key={feature.title}>
                <div className="walkthrough-copy">
                  <span className="feature-number mono">{pad(index + 1)}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  {feature.points?.length ? (
                    <ul>
                      {feature.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {feature.images?.map((image, i) => (
                  <Thumbnail key={image.src} image={image} index={firstImage + i} className="walkthrough-shot" onOpen={open} />
                ))}
              </li>
            ))}
          </ol>
        </div>
      ))}
      {lightbox}
    </section>
  );
}
