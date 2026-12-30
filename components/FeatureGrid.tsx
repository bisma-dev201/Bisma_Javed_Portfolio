import { pad } from "@/lib/format";
import type { Feature } from "@/lib/projects/types";

export function FeatureGrid({ features }: { features: Feature[] }) {
  if (!features.length) return null;

  return (
    <section className="case-features" aria-labelledby="features-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow mono">Inside the product</p>
          <h2 id="features-title">
            Key <em>features.</em>
          </h2>
        </div>
      </div>
      <div className="feature-grid">
        {features.map((feature, i) => (
          <div className="feature" data-reveal key={feature.title}>
            <span className="feature-number mono">{pad(i + 1)}</span>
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
        ))}
      </div>
    </section>
  );
}
