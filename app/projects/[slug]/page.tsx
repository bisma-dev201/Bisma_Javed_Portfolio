import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Gallery } from "@/components/Gallery";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Walkthrough } from "@/components/Walkthrough";
import { site } from "@/content/profile";
import { pad } from "@/lib/format";
import { getProject, getProjectPosition, projectImages, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Every project page is built ahead of time, so unknown slugs return 404.
export const dynamicParams = false;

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
    openGraph: {
      title: `${project.shortTitle} | ${site.name}`,
      description: project.summary,
      images: [site.ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { number, previous, next } = getProjectPosition(project.slug);

  return (
    <article className="case-study container">
      <Link className="back-link mono" href="/projects">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      <header className="case-header">
        <p className="eyebrow mono">
          {pad(number)} / {project.category}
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
        {project.url ? (
          <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">
            {project.urlLabel}
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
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
            <p key={paragraph} className={i === 0 ? "overview-lead" : undefined}>
              {paragraph}
            </p>
          ))}
          {project.note ? <p className="case-note">{project.note}</p> : null}
        </div>
      </section>
      {project.layout === "walkthrough" ? (
        <Walkthrough features={project.features} />
      ) : (
        <>
          <FeatureGrid features={project.features} />
          <Gallery images={projectImages(project)} ratio={project.galleryRatio} />
        </>
      )}
      {projects.length > 1 ? (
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
      ) : null}
    </article>
  );
}
