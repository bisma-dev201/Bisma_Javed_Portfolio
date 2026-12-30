export type SkillGroup = "frontend" | "backend" | "tools";

export type Skill = { name: string; mark: string; group: SkillGroup };

/** Tabs above the skills grid. */
export const skillGroups: { id: SkillGroup | "all"; label: string; description: string }[] = [
  { id: "all", label: "All skills", description: "The technologies and tools I use to design, build, and ship web applications." },
  { id: "frontend", label: "Frontend", description: "Languages, libraries, and frameworks for building interfaces on the web." },
  { id: "backend", label: "Backend & data", description: "Server-side development and databases for storing and working with application data." },
  { id: "tools", label: "Design & tools", description: "Tools for designing interfaces, collaborating, testing APIs, and managing code." },
];

export const skills: Skill[] = [
  { name: "HTML5", mark: "H5", group: "frontend" },
  { name: "CSS3", mark: "C3", group: "frontend" },
  { name: "JavaScript", mark: "JS", group: "frontend" },
  { name: "React.js", mark: "Re", group: "frontend" },
  { name: "Next.js", mark: "N", group: "frontend" },
  { name: "Vue.js", mark: "V", group: "frontend" },
  { name: "Tailwind CSS", mark: "Tw", group: "frontend" },
  { name: "Material UI", mark: "Mu", group: "frontend" },
  { name: "Bootstrap", mark: "B", group: "frontend" },
  { name: "Redux", mark: "Rx", group: "frontend" },
  { name: "Node.js", mark: "No", group: "backend" },
  { name: "Express.js", mark: "Ex", group: "backend" },
  { name: "MongoDB", mark: "Mg", group: "backend" },
  { name: "Mongoose", mark: "Ms", group: "backend" },
  { name: "PostgreSQL", mark: "Pg", group: "backend" },
  { name: "Figma", mark: "Fg", group: "tools" },
  { name: "Git", mark: "Gt", group: "tools" },
  { name: "GitHub", mark: "GH", group: "tools" },
  { name: "Visual Studio Code", mark: "VS", group: "tools" },
  { name: "Postman", mark: "Pm", group: "tools" },
  { name: "Slack", mark: "Sl", group: "tools" },
  { name: "Vercel", mark: "▲", group: "tools" },
];
