import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Gallery } from "@/components/Gallery";
import { ProjectVisual } from "@/components/Projects";
import { Walkthrough } from "@/components/Walkthrough";
import { contact, getProject, projectImages, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.shortTitle,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const images = projectImages(project);
  const href = project.url ?? `mailto:${contact.email}?subject=${encodeURIComponent(`About ${project.shortTitle}`)}`;
  const label = project.url ? project.urlLabel : "Ask about this project";
  const external = Boolean(project.url);

  return (
    <article className="case-study container">
      <Link className="back-link mono" href="/projects">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      <header className="case-header">
        <p className="eyebrow mono">
          {String(index + 1).padStart(2, "0")} / {project.category}
        </p>
        <h1>
          {project.shortTitle}
          <span className="lime">.</span>
        </h1>
        <p className="case-subtitle">{project.subtitle}</p>
      </header>
      <div className="case-bar">
        <dl>
          <div>
            <dt className="mono">Category</dt>
            <dd>{project.category}</dd>
          </div>
          {project.architecture ? (
            <div>
              <dt className="mono">Architecture</dt>
              <dd>{project.architecture}</dd>
            </div>
          ) : null}
          <div>
            <dt className="mono">Project</dt>
            <dd>{project.title}</dd>
          </div>
        </dl>
        <a
          className="button button-primary"
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
          <ArrowUpRight size={18} aria-hidden="true" />
          {external ? <span className="sr-only">(opens in a new tab)</span> : null}
        </a>
      </div>
      <div className="case-cover">
        <ProjectVisual project={project} priority large />
      </div>
      <section className="case-overview" data-reveal aria-labelledby="overview-title">
        <h2 id="overview-title" className="eyebrow mono">
          Overview
        </h2>
        <div>
          {project.overview.map((paragraph, i) => (
            <p key={paragraph} className={i === 0 ? "overview-lead" : ""}>
              {paragraph}
            </p>
          ))}
          {project.note ? <p className="case-note">{project.note}</p> : null}
        </div>
      </section>
      {project.slug === "econtract" ? (
        <Walkthrough features={project.features} />
      ) : project.features.length ? (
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
            {project.features.map((feature, i) => (
              <div className="feature" data-reveal key={feature.title}>
                <span className="feature-number mono">{String(i + 1).padStart(2, "0")}</span>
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
      ) : null}
      {project.slug === "econtract" ? null : <Gallery images={images} wide={project.slug === "ai-vision" || project.slug === "wateen-assist"} />}
      <nav className="case-pagination" aria-label="More projects">
        <Link href={`/projects/${previous.slug}`}>
          <span className="mono">
            <ArrowLeft size={15} aria-hidden="true" /> Previous project
          </span>
          <strong>{previous.shortTitle}</strong>
        </Link>
        <Link href={`/projects/${next.slug}`}>
          <span className="mono">
            Next project <ArrowUpRight size={15} aria-hidden="true" />
          </span>
          <strong>{next.shortTitle}</strong>
        </Link>
      </nav>
    </article>
  );
}
