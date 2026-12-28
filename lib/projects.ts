export type ProjectImage = { src: string; alt: string };

export type Feature = {
  title: string;
  description: string;
  points?: string[];
  images?: ProjectImage[];
};

export type Category = "Education" | "Recruitment" | "Business & operations" | "Other projects";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: Category;
  summary: string;
  overview: string[];
  theme: "lime" | "blue" | "lavender" | "orange" | "pink" | "teal" | "sand" | "red";
  cover?: ProjectImage;
  url?: string;
  urlLabel?: string;
  note?: string;
  features: Feature[];
  architecture?: string;
};

const img = (name: string, alt: string): ProjectImage => ({ src: `/projects/${name}.webp`, alt });

export const contact = {
  email: "bismajd201@gmail.com",
  github: "https://github.com/bisma-dev201",
  linkedin: "https://www.linkedin.com/in/bisma-javed-377301265",
};

export const projects: Project[] = [
  {
    slug: "fieldhub",
    title: "FieldHub",
    shortTitle: "FieldHub",
    subtitle: "Intelligent field operations platform",
    category: "Business & operations",
    summary: "Wateen’s field operations platform for tracking technicians, splices, and sites across its network in real time.",
    overview: [
      "FieldHub is Wateen’s intelligent field operations platform. It connects field work across the network, from the optical line terminal (OLT) to the last mile.",
      "The platform covers FTTH rollouts, GPON faults, VSAT links, and ISM wireless, with technicians, splices, and sites tracked in real time.",
    ],
    theme: "blue",
    cover: img("fieldhub-login", "FieldHub public sign-in page with a diagram of Wateen’s network"),
    url: "http://58.27.200.180:3000/",
    urlLabel: "Open FieldHub",
    note: "The field operations console requires Wateen credentials. This case study describes the publicly visible introduction.",
    features: [
      {
        title: "Fiber rollouts and faults",
        description: "FieldHub covers fiber-to-the-home (FTTH) rollouts and GPON faults. Its network overview traces the connection from the OLT exchange through GPON distribution to homes at the last mile.",
      },
      {
        title: "Satellite and wireless links",
        description: "Alongside fiber, the platform includes VSAT satellite links and ISM wireless connections as part of Wateen’s field operations.",
      },
      {
        title: "Real-time field tracking",
        description: "Technicians, fiber splices, and network sites are tracked in real time, bringing the field force and the network together in one platform.",
      },
      {
        title: "Access to the operations console",
        description: "The live field operations console uses Wateen credentials. Its sign-in page is protected by reCAPTCHA.",
      },
    ],
  },
  {
    slug: "ats",
    title: "ATS – Wateen Careers",
    shortTitle: "ATS",
    subtitle: "Wateen Careers",
    category: "Recruitment",
    summary: "Wateen’s careers website, where candidates discover openings, explore divisions, and learn about life at the company.",
    overview: [
      "The ATS project is available publicly as Wateen Careers. The site brings job discovery together with an introduction to Wateen’s culture, benefits, and divisions.",
      "Candidates can search for jobs by title, location, or division, apply to openings, or share their profile with the Wateen Talent Suite for future opportunities.",
    ],
    theme: "orange",
    cover: img("ats-cover", "Wateen Careers homepage with a job search bar over the Wateen office"),
    url: "https://careers.wateen.com/",
    urlLabel: "Visit Wateen Careers",
    features: [
      {
        title: "Job search and discovery",
        description: "Visitors can search by job title, keyword, or skill and narrow results by location and division. Advanced filters provide additional ways to refine a search.",
        points: ["Job listings show the role, location, and division", "Each listing provides an Apply action", "A map of Pakistan accompanies the job openings"],
        images: [img("ats-jobs", "Wateen job openings beside a map of Pakistan")],
      },
      {
        title: "Opportunities across divisions",
        description: "Candidates can explore opportunities across Wateen divisions, including ICT Solutions, Professional Services, Energy Solutions, AI & Software, and Cybersecurity.",
      },
      {
        title: "Life at Wateen",
        description: "The careers site introduces the company’s focus on people, growth, and purpose through employee testimonials and photographs of life at Wateen.",
      },
      {
        title: "Employee benefits",
        description: "Benefits are organized into expandable groups covering health and wellness, paid time off, financial wellbeing, learning and development, culture and recognition, and future opportunities.",
        images: [img("ats-benefits", "Wateen Careers division carousel and employee benefits")],
      },
      {
        title: "Talent community and accounts",
        description: "The Wateen Talent Suite lets people share their profile so the company can contact them when a suitable role opens. The site also provides separate candidate and staff login options.",
      },
    ],
  },
  {
    slug: "wateen-assist",
    title: "Wateen Assist",
    shortTitle: "Wateen Assist",
    subtitle: "Help and request tracking",
    category: "Business & operations",
    summary: "One place for Wateen employees and company profiles to get help, raise requests, and track progress.",
    overview: [
      "Wateen Assist brings support and requests into a single portal. Powered by Professional Services, it helps users get help, raise requests, and follow their progress.",
      "The portal serves both Wateen employees and company profiles, with a different sign-in identifier for each.",
    ],
    theme: "teal",
    cover: img("assist-cover", "Wateen Assist welcome and sign-in page"),
    url: "https://assist.wateen.com/",
    urlLabel: "Open Wateen Assist",
    note: "Wateen Assist requires an authorized account. This case study describes its public welcome page.",
    features: [
      { title: "Get help", description: "Users can turn to Wateen Assist as a central place to get help from Professional Services." },
      { title: "Raise requests", description: "The portal provides a single entry point for raising requests." },
      { title: "Track progress", description: "Users can follow the progress of their requests in the same portal." },
      {
        title: "Sign-in for employees and companies",
        description: "Wateen employees sign in with a username, while company profiles use an email address. The sign-in page includes password recovery and is protected by reCAPTCHA.",
      },
    ],
  },
  {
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
  },
  {
    slug: "bzu-lms",
    title: "Bahauddin Zakariya University – LMS",
    shortTitle: "BZU LMS",
    subtitle: "Bahauddin Zakariya University – Learning Management System",
    category: "Education",
    summary: "A learning management system developed for Bahauddin Zakariya University, one of Asia’s largest universities.",
    overview: [
      "This Learning Management System was developed by a team for Bahauddin Zakariya University (BZU), which offers a wide range of academic programs.",
      "The system digitalizes student enrollment, academic management, examinations, and faculty operations.",
    ],
    theme: "lavender",
    cover: img("bzu-dashboard", "BZU learning management system dashboard"),
    note: "The original demo is currently unavailable. Screenshots and details from the project are available below.",
    features: [
      {
        title: "Secure login and authentication",
        description: "Role-based authentication provides separate portals for students, faculty, and administrators, giving each group access to relevant features.",
        images: [img("bzu-login", "BZU LMS sign-in page")],
      },
      {
        title: "Admin and student dashboard",
        description: "The interactive dashboard provides a real-time overview of university activity.",
        points: ["Course enrollments and schedules", "Exam results and academic progress", "Notifications and university announcements", "Upcoming deadlines and events"],
        images: [img("bzu-dashboard", "BZU dashboard")],
      },
      {
        title: "Student and faculty data management",
        description: "A dynamic data table manages student records, exam results, and faculty assignments.",
        points: ["Search and filter records", "Export to PDF, Excel, and CSV", "Edit and update student details"],
        images: [img("bzu-records", "BZU admission system records table")],
      },
      {
        title: "Modals for actions",
        description: "Action-based modals support adding, editing, and deleting records across the system.",
        points: ["Add a new student or faculty member", "Edit existing details", "Delete records with confirmation"],
        images: [img("modal-form", "BZU record editing modal"), img("bzu-modals", "BZU confirmation dialog")],
      },
      {
        title: "Application form",
        description: "Students use the online application form to apply for courses, update their information, and upload necessary documents.",
        points: ["Form validation", "Secure document uploads", "Instant submission confirmation and tracking"],
        images: [img("bzu-form", "BZU application form")],
      },
    ],
  },
  {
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
  },
  {
    slug: "device-alfalah",
    title: "Device Alfalah",
    shortTitle: "Device Alfalah",
    subtitle: "Selected project",
    category: "Other projects",
    summary: "Device Alfalah is part of my portfolio. Get in touch to learn more about this project.",
    overview: ["Device Alfalah is one of the projects in my portfolio. For more information about the project and my work on it, please contact me by email."],
    theme: "red",
    features: [],
  },
  {
    slug: "wateen-digital",
    title: "Wateen Digital",
    shortTitle: "Wateen Digital",
    subtitle: "Wateen Digital Solutions",
    category: "Business & operations",
    summary: "The public website of Wateen Digital Solutions, a Dhabi Group company that presents professional services, enterprise solutions, cybersecurity, products, and telecom expertise.",
    overview: [
      "Wateen Digital Solutions LLC. describes itself as a Dhabi Group company focused on managing the technological needs of the UAE through professional services, enterprise solutions, managed cyber security, products, artificial intelligence, and telecom expertise.",
      "The public website introduces the company, its service areas, and a contact form for service requests. The footer credits TechAbout with the website’s design and development.",
    ],
    theme: "sand",
    cover: img("wateen-digital-cover", "Wateen Digital Solutions homepage over a Dubai waterfront"),
    url: "https://wateendigital.ae/",
    urlLabel: "Visit Wateen Digital",
    note: "Some browsers show a certificate warning for this site. This case study describes the public pages and does not assign a specific development role.",
    features: [
      {
        title: "Who we are",
        description: "The company page explains that Wateen Digital Solutions is a Dhabi Group company offering professional services, managed cyber security, enterprise solutions, and telecom expertise.",
        images: [img("wateen-digital-about", "Who We Are page for Wateen Digital Solutions")],
      },
      {
        title: "Professional services",
        description: "This section covers resource outsourcing, customized software development, data management, application management, and enterprise architecture.",
        points: ["Resource outsourcing for roles such as software developers, QA engineers, and UI/UX designers", "Custom software development, including cloud-native applications", "Data management, business intelligence, and reporting"],
      },
      {
        title: "Enterprise solutions",
        description: "Enterprise solutions cover IT infrastructure, networks and security, unified collaboration, compute and storage, and managed network services.",
      },
      {
        title: "Managed cyber security",
        description: "The cybersecurity page describes protection across devices, applications, networks, data, and users, including incident response, threat intelligence, and endpoint security.",
      },
      {
        title: "Products and artificial intelligence",
        description: "The products page lists Campus Management System, Connect95, a smart energy monitoring platform, and an AI-driven proposal and project cost tool. The artificial intelligence page lists offerings such as AI vision analytics, object recognition, and automated customer care.",
      },
      {
        title: "Telecom expertise",
        description: "Telecom expertise covers optical fiber deployment, transmission networks, access networks including GPON and FTTx, and voice and LDI services.",
      },
    ],
  },
];

export const categories: Category[] = ["Education", "Recruitment", "Business & operations", "Other projects"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectImages(project: Project): ProjectImage[] {
  const images = [...(project.cover ? [project.cover] : []), ...project.features.flatMap((f) => f.images ?? [])];
  return images.filter((image, index) => images.findIndex((other) => other.src === image.src) === index);
}
