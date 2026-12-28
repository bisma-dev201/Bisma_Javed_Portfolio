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

export const projects: Project[] = [
  {
    slug: "fieldhub",
    title: "FieldHub",
    shortTitle: "FieldHub",
    subtitle: "Intelligent field operations platform",
    category: "Business & operations",
    summary: "Wateen’s field operations console for live crew tracking, ticket handling, zone performance, and fiber-guard patrols.",
    overview: [
      "FieldHub is Wateen’s intelligent field operations platform. After sign-in, supervisors land on a live operations desk that shows ticket load, crew availability, and a map of field teams across the network.",
      "The console brings ticket queues, daily zone summaries, rosters, SLA rules, escalation, and fiber-guard patrols into one React application, so operations staff can assign work and watch field progress in real time.",
    ],
    theme: "blue",
    cover: img("fieldhub-login", "FieldHub sign-in page with a diagram of Wateen’s network"),
    url: "http://localhost:3001/",
    urlLabel: "Open FieldHub",
    note: "The field operations console requires Wateen credentials. Screenshots below include the sign-in page and the signed-in operations desk.",
    features: [
      {
        title: "Sign-in to the operations console",
        description: "The public entry page introduces FieldHub as Wateen’s intelligent field operations platform, from the OLT exchange to the last mile. Staff sign in with Wateen credentials, and the form is protected by reCAPTCHA.",
        images: [img("fieldhub-login", "FieldHub sign-in page with a diagram of Wateen’s network")],
      },
      {
        title: "Live Field Tracker",
        description: "The home dashboard greets the signed-in user and summarizes the day’s tickets by status, including unassigned, on-hold, escalation, and breached work. A live operations map shows field crew presence, busy and available teams, and ticket activity across the city. Below the map, the desk shows SLA compliance, demand versus capacity, and quick actions for tickets, rosters, and the live map.",
        points: ["Filter by team, region, status, and date", "Track available and busy field units on the map", "Review SLA health, demand versus capacity, and quick actions"],
        images: [img("fieldhub-dashboard", "FieldHub live field tracker with ticket cards, operations map, SLA health, and quick actions")],
      },
      {
        title: "Ticket Dashboard View",
        description: "Ticket Dashboard View shows how open work is distributed and where SLA pressure is building. Supervisors can filter by queue, region, city, zone, status, and area executive, then review an OFC breach queue report by region and aging bucket.",
        points: ["Status distribution across the current ticket set", "Breach aging from under 4 hours through more than 48 hours", "Filters for queue, region, city, zone, and status"],
        images: [img("fieldhub-tickets", "FieldHub ticket dashboard with status distribution and breach queue report")],
      },
      {
        title: "Ticket Management",
        description: "Ticket Management is the working view for a single operational ticket. Staff can follow progress from new through assigned, accepted, in progress, on hold, and resolved, then assign a technician, hold or cancel the ticket, update the queue, add notes, and review history.",
        points: ["Platform, segment, assignee, and handling queue on one screen", "Actions for assign, hold, queue update, cancel, notes, and resolve", "Activity logs for status changes"],
      },
      {
        title: "Daily Zone Summary",
        description: "Daily Zone Summary reports day and night zone performance. For a selected city and shift window, it lists teams, resolved tickets, pending tickets, and trouble-ticket counts by zone, with CSV export for follow-up.",
        points: ["Day shift from 08:00 to 20:00 and night coverage", "Zone rows for teams, resolved, pending, and TT count", "Export the report as CSV"],
        images: [img("fieldhub-zone-summary", "FieldHub daily zone summary for Lahore day shift")],
      },
      {
        title: "Fiber Guards",
        description: "Fiber Guards Overview tracks patrol riders across regions. The board shows online and offline rider status, distance covered, fiber deployed, fuel use, and coverage by city and assigned area.",
        points: ["Rider availability for the selected date", "Distance, fiber deployed, fuel, cities, and areas", "Historical trends and insights below the live totals"],
        images: [img("fieldhub-fiber-guards", "FieldHub fiber guards overview with patrol and deployment totals")],
      },
      {
        title: "Admin, reports, and configuration",
        description: "Super admins manage users, teams, and page access. Reports cover rider activity and report management. Configuration includes monthly and team rosters, SLA rules, locations, and internal update templates, with escalation matrix and team hierarchy for handoff.",
      },
    ],
  },
  {
    slug: "ats",
    title: "ATS – Wateen Careers",
    shortTitle: "ATS",
    subtitle: "Wateen Careers",
    category: "Recruitment",
    summary: "Wateen’s public careers site and applicant tracking front door, where candidates search openings, read job descriptions, and apply through the Talent Suite.",
    overview: [
      "ATS is the public Wateen Careers experience at careers.wateen.com. The homepage introduces the company, then lets visitors search jobs by title, location, or division and browse current openings beside a map of Pakistan.",
      "From there, candidates can open a full job description, apply for a role, or join the Wateen Talent Suite. Candidate sign-in uses email, and Wateen employees have a separate login path.",
    ],
    theme: "orange",
    cover: img("ats-hero-live", "Wateen Careers homepage with a job search bar over the Wateen office at dusk"),
    url: "https://careers.wateen.com/",
    urlLabel: "Visit Wateen Careers",
    note: "The careers site is public. Applying and account access continue in the Wateen Talent Suite. Screenshots below show the public careers pages and the sign-in screen.",
    features: [
      {
        title: "Homepage search",
        description: "The landing page opens with a full-width search for jobs by title, location, or division. Visitors can also jump to Life at Wateen, Benefits, Functions, Talent Community, the corporate website, or Login.",
        points: ["Search jobs by title, location, or division", "Filter by location and division", "Advanced filters and a live openings count"],
        images: [img("ats-hero-live", "Wateen Careers homepage search over the Wateen office")],
      },
      {
        title: "Culture: people, growth, and purpose",
        description: "Below the hero, the site explains Wateen’s culture through three ideas: People, Growth, and Purpose. The section frames careers around collaboration, development, and work that reaches beyond the desk.",
        images: [img("ats-culture-live", "Wateen Careers culture section covering people, growth, and purpose")],
      },
      {
        title: "Job openings and location map",
        description: "Wateen Job Openings lists featured roles with city and division, an Apply action, and a Pakistan map marked with hiring locations. View Jobs opens the full board of current positions.",
        points: ["Featured roles with city and division", "Apply from the homepage list", "View Jobs for the complete openings board"],
        images: [img("ats-openings-live", "Wateen job openings beside a map of Pakistan")],
      },
      {
        title: "Open positions board",
        description: "The Open Positions page lists every current role in a sortable table. Candidates can search by job title, department, or keyword, then filter by department and location. Each row shows division, department, city, posted date, View JD, and Apply.",
        points: ["Search and filter by department and location", "Sort by position, division, department, location, or posted date", "View JD or Apply from each row"],
        images: [img("ats-positions-live", "Wateen Careers open positions table with search and filters")],
      },
      {
        title: "Job description",
        description: "View JD opens a job description with the role, department, city, and posted date. The modal covers the position summary, key responsibilities, skills, and qualifications, then offers Close or Apply for this role.",
        images: [img("ats-jd-live", "Wateen Careers job description modal for an Executive role")],
      },
      {
        title: "Opportunities across divisions",
        description: "Find Your True Fit is a carousel of Wateen divisions, including ICT Solutions, Professional Services, Enterprise Business, Energy Solutions, Commercial, Finance, Human Resources, Admin, Marketing, Legal, Procurement, AI & Software, and Cybersecurity.",
        images: [img("ats-divisions-live", "Wateen Careers division carousel under Find Your True Fit")],
      },
      {
        title: "Employee benefits",
        description: "We Take Care Of Our Own groups benefits into Health & Wellness, Paid Time Off, Financial Wellbeing, Learning & Development, Culture & Recognition, and Future Opportunities. Each card expands into the related coverage, leave, pay, training, and recognition details.",
        images: [img("ats-benefits-live", "Wateen Careers employee benefits cards")],
      },
      {
        title: "Company snapshot",
        description: "The Legacy Behind The Name presents headline figures for years of excellence, people at work, locations nationwide, and current opportunities.",
        images: [img("ats-legacy-live", "Wateen Careers legacy statistics for years, people, locations, and opportunities")],
      },
      {
        title: "Life at Wateen and the talent community",
        description: "Life at Wateen is a photo gallery of everyday moments at the company. The Talent Suite banner invites people to share a profile so Wateen can get in touch when a suitable role opens.",
        images: [img("ats-life-live", "Life at Wateen photo gallery and Talent Suite invitation")],
      },
      {
        title: "Talent Suite sign-in",
        description: "Login opens the Wateen Talent Suite. Candidates sign in with email and password, can create an account or reset a forgotten password, and the form is protected by reCAPTCHA v3. Wateen Employee Login is offered as a separate path.",
        images: [img("ats-login-live", "Wateen Talent Suite candidate sign-in with employee login")],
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
