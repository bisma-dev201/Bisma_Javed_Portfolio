/** Site-wide details used in metadata, the header, and the footer. */
export const site = {
  name: "Bisma Javed",
  initials: "bj",
  title: "Bisma Javed — Software Engineer",
  description:
    "Bisma Javed is a software engineer from Lahore, Pakistan, building web technologies and digital products with React.js, Next.js, and Node.js.",
  location: "Lahore, Pakistan",
  themeColor: "#11130f",
  ogImage: { url: "/og.jpg", type: "image/jpeg", width: 1200, height: 630 },
};

export const contact = {
  email: "bismajd201@gmail.com",
  github: "https://github.com/bisma-dev201",
  linkedin: "https://www.linkedin.com/in/bisma-javed-377301265",
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  dates: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Wateen Telecom Limited",
    location: "Lahore, Pakistan",
    dates: "Jun 2025 – Present",
  },
  {
    role: "Software Engineer",
    company: "Nearpeer",
    location: "Lahore, Pakistan",
    dates: "Oct 2024 – May 2025",
  },
  {
    role: "Front-End Development Intern",
    company: "Dost",
    location: "Lahore, Pakistan",
    dates: "May 2024 – Sep 2024",
  },
];

export const education = {
  degree: "Bachelor’s (Hons)",
  school: "Government College University of Faisalabad (GCUF)",
  location: "Pakistan",
  dates: "2020 – 2024",
};

/** Technologies in the scrolling banner under the hero. */
export const stack = ["React.js", "Next.js", "Node.js", "JavaScript", "MongoDB", "Express.js"];
