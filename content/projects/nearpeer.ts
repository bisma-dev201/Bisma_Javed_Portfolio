import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
  slug: "nearpeer",
  title: "Nearpeer – Scalable Education Platform",
  shortTitle: "Nearpeer",
  subtitle: "Scalable education platform",
  category: "Education",
  summary: "A microservices-based education platform providing courses and test preparation materials to students.",
  overview: [
    "Nearpeer is a scalable, microservices-based e-learning platform offering free and premium courses, test preparation materials, and educational resources.",
    "It supports online learning through interactive content, secure transactions, and personalized experiences.",
  ],
  theme: "lime",
  architecture: "Microservices",
  cover: img("nearpeer-landing", "Nearpeer homepage showcasing courses"),
  url: "https://nearpeer.org",
  urlLabel: "Visit Nearpeer",
  features: [
    {
      title: "Engaging landing page",
      description: "The homepage uses dynamic images to showcase featured courses, user testimonials, and promotions.",
      images: [img("nearpeer-landing", "Nearpeer landing page")],
    },
    {
      title: "Secure login and authentication",
      description: "Role-based authentication provides dedicated portals for students, instructors, and administrators.",
      images: [img("nearpeer-login", "Nearpeer login page")],
    },
    {
      title: "Comprehensive course marketplace",
      description: "Students can browse a wide range of free and paid courses.",
      points: ["Skill-based and academic courses", "Structured course bundles with interactive lessons", "Course ratings and user reviews"],
      images: [img("nearpeer-bundles", "Nearpeer course bundles")],
    },
    {
      title: "Interactive course details and lectures",
      description: "Each course includes a detailed syllabus, video lectures, notes, and quizzes. Mock exams, quizzes, and interactive assessments help students prepare for competitive exams.",
      images: [img("nearpeer-bundle-details", "Nearpeer course bundle details")],
    },
  ],
});
