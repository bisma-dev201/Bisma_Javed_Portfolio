import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
  slug: "dost",
  title: "DOST Technologies – Recruitment Platform",
  shortTitle: "DOST Technologies",
  subtitle: "Recruitment platform",
  category: "Recruitment",
  summary: "A recruitment platform that streamlines job search and hiring, connecting job seekers with suitable opportunities.",
  overview: [
    "DOST Technologies is a product-based company providing recruitment services similar to Indeed.",
    "Its platform automates job postings, streamlines candidate screening, and facilitates interview scheduling.",
  ],
  theme: "pink",
  cover: img("landing-page1", "DOST recruitment platform landing page"),
  note: "The original demo is currently unavailable. Screenshots and details from the project are available below.",
  features: [
    {
      title: "Landing page",
      description: "The landing page introduces the recruitment platform, its benefits for employers, its hiring process, and its hiring models.",
      images: [
        img("landing-page1", "DOST landing page introduction"),
        img("landing-page2", "DOST benefits section"),
        img("landing-page3", "DOST hiring process section"),
        img("landing-page4", "DOST hiring models section"),
      ],
    },
    {
      title: "Job listings",
      description: "Job matching connects job seekers with suitable opportunities based on their skills, experience, and preferences.",
      images: [img("job-lists", "DOST job preferences and matching form")],
    },
    {
      title: "Job description",
      description: "The job description screen presents the details of an individual opportunity.",
      images: [img("job-view", "DOST job description screen")],
    },
  ],
});
