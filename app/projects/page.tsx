import type { Metadata } from "next";
import { ProjectGrid } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Bisma Javed’s projects in education, recruitment, and business operations.",
};

export default function ProjectsPage() {
  return (
    <section className="container projects-page">
      <p className="eyebrow mono">Project index</p>
      <h1>
        Selected <em>work.</em>
      </h1>
      <p className="page-intro">Explore the platforms I’ve worked on, with an overview of each product and the features it provides.</p>
      <ProjectGrid />
    </section>
  );
}
