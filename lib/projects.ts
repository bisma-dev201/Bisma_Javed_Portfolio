export type ProjectImage = { src: string; alt: string; tall?: boolean };

export type Feature = {
  title: string;
  description: string;
  points?: string[];
  images?: ProjectImage[];
  phase?: string;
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
    subtitle: "IT service management and ticketing platform",
    category: "Business & operations",
    summary: "Wateen’s ticketing platform for service requests and incidents, with approvals, queue routing, SLA tracking, reporting, and a project delivery workspace.",
    overview: [
      "Wateen Assist is an IT service management platform powered by Professional Services. Employees and client companies use it to request services and report issues, and support teams work those tickets through to resolution.",
      "Each ticket is tied to an application or system in the configuration management database (CMDB), which routes it to the right service queue. Tickets pass through approval where needed, run against SLA targets, and the requester is asked to rate the outcome. A separate workspace, PS 360, covers project delivery from request intake through sprints and QA.",
    ],
    theme: "teal",
    cover: img("assist-cover", "Wateen Assist welcome and sign-in page"),
    url: "https://assist.wateen.com/",
    urlLabel: "Open Wateen Assist",
    note: "Wateen Assist requires an authorized account. This case study covers its four role-based portals, with screenshots of selected pages. Many PS 360 screens show sample data.",
    features: [
      {
        title: "Sign-in and role-based portals",
        description: "Wateen employees sign in with a username and company users with an email address. People with more than one role choose a portal after sign-in and can switch between portals from the account menu.",
        points: ["End User: raise and track tickets, and approve them as a line manager", "Queue Holder: triage and fulfill tickets in assigned queues", "Administrator: configure the catalog, queues, SLAs, CMDB, and access", "Project Manager: run projects, sprints, and delivery insights in PS 360"],
        images: [img("assist-roles", "Wateen Assist portal chooser with End User, Queue Holder, Administrator, and Project Manager cards")],
      },
      {
        title: "Employee self-service and virtual agent",
        description: "The End User home offers three starting points: request something from the service catalog, report an issue, or give feedback. Latest and past tickets sit below, each with search, column filters, and date ranges. A chat assistant answers questions from the knowledge base, checks on tickets, and can raise new ones.",
        points: ["Requester details filled in from the employee profile", "Raise a ticket for yourself or on behalf of a colleague", "Catalog items filtered by the chosen application or system", "SLA target shown as soon as a priority is picked, plus file attachments", "Ticket numbers in chat replies open the ticket directly"],
        images: [
          img("assist-home", "End User home with request, issue, and feedback cards above the latest tickets"),
          img("assist-new-request", "New service request form with requester details, configuration item, catalog item, and priority"),
        ],
      },
      {
        title: "Approvals and feedback",
        description: "Catalog items that need approval wait for a manager or head of department before entering a service queue. Once a ticket is resolved, the requester reviews the fix and decides what happens next.",
        points: ["My Approvals lists pending decisions and past outcomes", "Accept the resolution or reopen the ticket", "Star rating for customer satisfaction (CSAT) with comments", "Pending and submitted feedback in separate lists"],
      },
      {
        title: "Operations overview and queues",
        description: "Queue holders and administrators start on an overview of open incidents and requests, pending approvals, SLA breaches, resolved tickets, and their own assignments. Pages open in closable tabs, and the header searches tickets by number.",
        points: ["My Queue shows open and pending work for the user’s queues", "Quick filters for unassigned, assigned, and newly queued tickets", "Advanced filters that combine field rules with AND / OR", "Notifications for approvals and the latest tickets"],
        images: [img("assist-overview", "Administrator overview with ticket totals, the latest tickets, and the navigation menu open")],
      },
      {
        title: "Ticket handling",
        description: "The ticket page brings together the requester, SLA deadline, priority, configuration item, queue, and assignee. New tickets are routed automatically and queue members are notified by email. An administrator or the application lead can move a ticket to another queue.",
        points: ["Assign, hold, resume, reject, or resolve a ticket", "Convert between incident and service request", "Split work into sub-tasks, each with its own queue and assignee", "Record the root cause and action taken at resolution", "Work notes, attachments, an activity stream, and a full activity log"],
        images: [img("assist-incident", "Incident detail page with SLA, queue, assignee, work notes, and activity stream")],
      },
      {
        title: "Priority and SLA rules",
        description: "A matrix of impact and urgency sets each ticket’s priority. Administrators then define how long each priority has for resolution.",
        points: ["Separate targets for service requests and incidents", "Extra time added for specific departments", "Fixed targets for individual catalog items", "L1 to L3 escalation and automatic closure after seven days"],
        images: [img("assist-sla", "Priority matrix of impact and urgency above SLA targets by ticket type")],
      },
      {
        title: "Service catalog, queues, and CMDB",
        description: "Administrators shape how work enters the platform and who handles it. Changes apply across the platform immediately.",
        points: ["Service Catalog: items per department with approval and fulfillment steps", "Queues & Members: support teams grouped by department and sub-department", "CMDB: applications and systems with class, owning queue, status, and location", "CMDB Leads: an owner for each application", "RCA List and Action Taken List: resolution options shared or specific to one system"],
        images: [img("assist-cmdb", "CMDB configuration items with class, department, queue, and status")],
      },
      {
        title: "Reports and dashboards",
        description: "The Reports Dashboard measures ticket volume, resolution time, SLA risk, aging, and pending feedback. Filters cover department, queue, employee, ticket type, and date, and selecting a figure filters the ticket list below.",
        points: ["Breakdowns by state, priority, department, and queue", "Employee workload, with a team view for queue leads", "Aging tickets lists work open beyond a chosen number of days", "Reports Management keeps a history of changes to SLA and resolution settings"],
        images: [img("assist-reports", "Reports Dashboard with an Ask Wateen Assist box, filters, and ticket metrics")],
      },
      {
        title: "Users, companies, and onboarding",
        description: "Access controls cover Wateen staff, client companies, and new joiners.",
        points: ["Users & Roles assigns portal roles to employees", "Company users sets up client companies, their departments, and the systems they can reach", "Company admins see all of their company’s tickets, while other users see their own", "Account Creation sends new joiner requests for approval, with a filterable list of all requests"],
      },
      {
        title: "PS 360 project workspace",
        description: "PS 360 is the Project Manager portal for Professional Services delivery. Its dashboard tracks open requests, SLA compliance, resolution time, team occupancy, and satisfaction, and flags blocked work and the active sprint.",
        points: ["PM Queue groups requests into triage, build, QA, and resolve stages", "All Requests with status and team filters and export", "Process Map shows the path for new requests, modifications, and live issues", "Each request keeps one shared conversation for the requester and the team"],
        images: [
          img("assist-pm-dashboard", "PS 360 dashboard with delivery metrics, volume trends, request status, and team load"),
          img("assist-process-map", "PS 360 process map showing ten steps from request raised to requester closure"),
        ],
      },
      {
        title: "Sprints and action register",
        description: "During triage, project managers attach a request to a project and plan new work as a sprint. The Delivery page has three views of the same work items.",
        points: ["Board: drag-and-drop lanes per queue, from To Do through QA to Done", "Plan: schedule work into sprints", "Track: burndown, velocity, sprint load, and bug sources", "Action Register: deliverables, dependencies, risks, and decisions linked to work items"],
        images: [img("assist-delivery", "PS 360 delivery tracking with sprint progress, burndown, and velocity charts")],
      },
      {
        title: "Delivery insights and setup",
        description: "Insight pages cover quality, capacity, and performance, while setup pages hold the rules behind the workspace.",
        points: ["QA Overview: pass rate, open defects, and cycle time", "Occupancy: workload by team and person, including bench time", "AI Forecast: demand against capacity, skill gaps, and SLA breach risk", "Delivery Scoring: a scorecard weighted on quality, timeline, QA, and CSAT", "Setup for projects, SLAs, notification rules, users, and role permissions"],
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
    slug: "alfalah",
    title: "Alfalah Insurance",
    shortTitle: "Alfalah",
    subtitle: "Digital insurance platform",
    category: "Business & operations",
    summary: "Frontend design for Alfalah Insurance’s digital insurance platform, from the sign-in screen to the admin home.",
    overview: [
      "The Alfalah Insurance digital platform opens on a split sign-in screen. The left panel carries the brand, the line “Protection, engineered end to end.”, and short notes on coverage, scalability, and security. The right panel is a simple sign-in form with email, password, and a Continue button.",
      "After sign-in, the admin home is a white workspace: a left navigation rail, a top bar with the Alfalah mark, overview cards, and recent tables for customers, policies, claims, and endorsements. My work on this project was the frontend design of these screens.",
    ],
    theme: "red",
    cover: img("alfalah-login", "Alfalah Insurance sign-in screen with the brand panel and the sign-in form"),
    url: "https://web.dev.digital.alfalahinsurance.com/login",
    urlLabel: "Open Alfalah Insurance",
    note: "This case study covers the frontend design of the sign-in screen and the admin home. The operations modules behind the home screen are outside this write-up.",
    features: [
      {
        title: "Sign-in screen",
        description: "The sign-in page splits the screen in two. The dark left side introduces the Digital Insurance Platform with coverage, scalability, and security notes, plus status badges for operations, encryption, role-based access, and the audit trail. The light right side holds the sign-in form, a forgot-password link, and a red Continue button.",
        points: ["Split brand panel and sign-in form", "Coverage, scalability, and security notes", "Email, password, and Continue"],
        images: [img("alfalah-login", "Alfalah Insurance sign-in screen with the brand panel and the sign-in form")],
      },
      {
        title: "Admin home",
        description: "The admin home greets the signed-in user and shows overview cards for customers, policies, endorsements, and claims. Below the cards, recent tables list customers, policies, claims, and endorsements. The left rail groups the main workspace and administration, and the top bar keeps the Alfalah mark, notifications, and the account menu.",
        points: ["Overview cards for customers, policies, endorsements, and claims", "Recent tables for customers, policies, claims, and endorsements", "Left navigation and a top bar with notifications and the account menu"],
        images: [{ ...img("alfalah-dashboard", "Alfalah Insurance admin home with overview cards and recent customer, policy, claim, and endorsement tables"), tall: true }],
      },
    ],
  },
  {
    slug: "wateen-digital",
    title: "Wateen Digital",
    shortTitle: "Wateen Digital",
    subtitle: "Wateen Digital Solutions",
    category: "Business & operations",
    summary: "The public website of Wateen Digital Solutions, a Dhabi Group company that presents professional services, enterprise solutions, cybersecurity, products, AI, and telecom expertise.",
    overview: [
      "Wateen Digital Solutions LLC is the public site of a Dhabi Group company that describes its mission as managing the technological needs of the UAE. The homepage is a full-page slider: a Dubai waterfront hero, Business Focus Areas, Who We Are, Why Choose Wateen, Announcements, certified resources, partners, and a Get In Touch close.",
      "Inner pages walk through professional services, enterprise infrastructure, managed cyber security, product and AI slides, telecom expertise, and a Request For Services form. The footer credits TechAbout with the website’s design and development.",
    ],
    theme: "sand",
    cover: img("wateen-digital-cover", "Wateen Digital Solutions homepage hero over a Dubai waterfront"),
    url: "https://wateendigital.ae/",
    urlLabel: "Visit Wateen Digital",
    note: "This case study describes the public pages at wateendigital.ae and does not assign a specific development role. The footer credits TechAbout with design and development.",
    features: [
      {
        title: "Homepage hero and section slider",
        description: "The landing page opens with We Manage Your Technological Needs over a Dubai waterfront, a short mission statement, and a READ MORE button. Navigation covers Home, Professional Services, Enterprise Solutions, Managed Cyber Security, Products, Artificial Intelligence, and Telecom Expertise. Right-side dots move through Welcome, Services, Who We Are, Why Choose, Announcements, Certifications, Partners, and Contact.",
        points: ["Full-page homepage sections with a right-side dot navigator", "READ MORE from the hero into the rest of the site", "Get In Touch close with email, Dubai Media City address, and social links"],
        images: [img("wateen-digital-cover", "Wateen Digital homepage hero over a Dubai waterfront")],
      },
      {
        title: "Business Focus Areas",
        description: "Below the hero, Business Focus Areas is a two-slide carousel. The first slide shows Professional Services, Enterprise Solutions, and Managed Cyber Security. The second continues with Enterprise Solutions, Managed Cyber Security, and Telecom Expertise.",
        images: [img("wateen-digital-focus", "Wateen Digital Business Focus Areas carousel")],
      },
      {
        title: "Who We Are",
        description: "Who We Are presents Wateen Digital Solutions LLC as a Dhabi Group company transforming the digital landscape of the UAE. The copy notes two decades in the business, partnerships with global OEMs, and work for enterprises in Pakistan and the international ICT landscape. A dedicated Who We Are page repeats the same introduction under a team banner.",
        images: [img("wateen-digital-who", "Wateen Digital homepage Who We Are section")],
      },
      {
        title: "Why Choose Wateen",
        description: "Why Choose Wateen uses four cards: Experience with certified and trained resources, Partnerships with global OEMs, Skill Readiness with 500+ Advanced Technical, IT, and Telecom resources for UAE projects, and an Operating Model of UAE sales presence supported by a Pakistan delivery team.",
        points: ["Experience and certified resources", "Partnerships with global OEMs", "500+ skill-ready resources for UAE projects", "UAE sales presence with Pakistan project delivery"],
        images: [img("wateen-digital-why", "Why Choose Wateen cards for experience, partnerships, skill readiness, and operating model")],
      },
      {
        title: "Announcements, certifications, and partners",
        description: "Announcements highlight a MoU with AAA Law Firm on digital transformation and a CDM Smith UAE partnership. Experienced & Certified Resources animates counters to 500+ Resources and 250+ Certifications, then rotates badges such as Cisco CCNP, ITIL, Huawei HCIE and HCNP, Java, Microsoft, .NET, Angular, PMP, and VMware. Our Partners rotates OEM logos including Fortinet, Informatica, Splunk, SolarWinds, Snowflake, SentinelOne, Oracle, LogRhythm, and Juniper Networks.",
        points: ["AAA Law Firm and CDM Smith UAE announcements", "Animated 500+ resources and 250+ certifications", "Rotating certification badges and partner logos"],
        images: [
          img("wateen-digital-certs", "Wateen Digital certified resources with 500+ resources and 250+ certifications"),
          img("wateen-digital-partners", "Wateen Digital partner logos including Informatica, Splunk, Oracle, and SentinelOne"),
        ],
      },
      {
        title: "Professional services",
        description: "Professional Services covers resource outsourcing, customized software development, data management, application management, TOGAF enterprise architecture, cloud services, and COTS products. Resource Outsourcing lists roles from Solution Architect and Software Developer through QA, Scrum Master, DBA, UI/UX, security, network, and blockchain. Data Management lists ETL/ELT, AI/ML, big data, warehouse, cloud data lake, and managed BI. Application Management is framed as Plan & Design, Build & Test, and Run & Optimize. A dedicated Resource Outsourcing page offers expert outsourcing tailored to the business.",
        points: ["Twenty resource-outsourcing roles, from architects to blockchain developers", "Custom software, data management, AMS, TOGAF architecture, cloud, and COTS", "Dedicated Resource Outsourcing page with a request path"],
        images: [img("wateen-digital-professional", "Wateen Digital Professional Services page")],
      },
      {
        title: "Enterprise solutions",
        description: "Enterprise Solutions & Services introduces IT infrastructure for a secure, seamless operating environment. Advanced Technical Services covers Planning & Audit and Design, Build & Operate. IT Infrastructure Solutions & Services then lists Networks & Security, Unified Collaborations, Compute & Storage, Managed Security, and Managed Network Services.",
        points: ["Planning & Audit and Design, Build & Operate", "Networks, unified collaboration, compute and storage", "Managed security and managed network services"],
        images: [img("wateen-digital-enterprise", "Wateen Digital Enterprise Solutions and Services page")],
      },
      {
        title: "Managed cyber security",
        description: "Managed Cyber Security is organized around the NIST Cybersecurity Framework: Identify, Protect, Detect, Respond, and Recover. Cards apply that model to Devices (EDR, SIEM, SOAR and MDR), Applications (VA, IR, and penetration testing), Networks (VA, XDR, SIEM and IR), Data (DLP and SIEM), and Users (EDR, SIEM, SOAR and MDR).",
        points: ["NIST Identify, Protect, Detect, Respond, and Recover", "Coverage across devices, applications, networks, data, and users", "EDR, SIEM, SOAR, MDR, DLP, VA, and penetration testing"],
        images: [img("wateen-digital-cyber-nist", "Wateen Digital NIST cybersecurity framework cards")],
      },
      {
        title: "Products",
        description: "Products is a full-page slider. After the Our Products intro, each slide presents a product with key features, a business outcome, and REQUEST A DEMO: Campus Management System ERP@Cloud, Connect95, Smart Energy Monitoring Platform, AI-Driven Proposal and Project Cost Management, FleetOps360, AI-Based Chatbot for Data Analytics, and Wateen Watapp.",
        points: ["Campus Management System for academic and administrative ERP", "Connect95 for attendance, HR tasks, payroll, and timesheets", "Energy monitoring, proposal and cost management, FleetOps360, analytics chatbot, and Watapp"],
        images: [img("wateen-digital-connect95", "Connect95 product slide")],
      },
      {
        title: "Artificial intelligence",
        description: "Artificial Intelligence uses the same full-page slider pattern. The hero reuses the Products intro copy, then walks through AI Vision Analytics, Enterprise Analytics Chatbot, Object Recognition, AI-Driven Biomechanics, Automated Customer Care, Smart Gesture Recognition, Next-Gen Virtual Try-On, AI-Driven Infrastructure Protection, Health Management Solution, and Smart Building Management Solution. The last slide lists expertise in NLP, computer vision, reinforcement learning, generative models, predictive analytics, and recommendation systems. On the live site, the Enterprise Analytics Chatbot bullets include attendance, floor, and vehicle items, and the Smart Building bullets repeat the Infrastructure Protection list.",
        points: ["Ten AI solution slides, each with REQUEST A DEMO", "Vision, chatbot, recognition, biomechanics, customer care, gesture, try-on, infrastructure, health, and buildings", "Closing expertise cards for NLP, CV, RL, generative, predictive, and recommendation work"],
        images: [
          img("wateen-digital-ai", "Wateen Digital Artificial Intelligence intro slide"),
          img("wateen-digital-ai-expertise", "Our Expertise in AI Solutions cards"),
        ],
      },
      {
        title: "Telecom expertise",
        description: "Telecom Expertise opens with more than 42,000 km of fiber network planned, designed, deployed, and managed over two decades. The service list covers Optical Fiber Deployment, Transmission Network, Access Network (GPON & FTTx), and Voice/LDI Services.",
        points: ["42,000+ km of fiber network experience", "Optical fiber deployment and transmission", "GPON and FTTx access, plus voice and LDI"],
        images: [img("wateen-digital-telecom", "Wateen Digital Telecom Expertise page with 42,000 km fiber banner")],
      },
      {
        title: "Contact and service request",
        description: "Contact Us shows the Dubai Media City address and info@wateendigital.ae, then a Request For Services form for name, phone, subject, company name, company email, city, and message. The form notes that it is protected by reCAPTCHA v3. The footer repeats About Us, Our Services, Quick Links including Careers, Subscribe, Get In Touch, and the TechAbout credit.",
        points: ["Email and Concord Tower, Media City address", "Request For Services form with reCAPTCHA v3", "Footer links for careers, media, sitemap, and subscribe"],
        images: [img("wateen-digital-contact-form", "Wateen Digital Request For Services form")],
      },
    ],
  },
  {
    slug: "econtract",
    title: "eContract",
    shortTitle: "eContract",
    subtitle: "Dubai digital contract platform",
    category: "Business & operations",
    summary: "A Dubai digital contract platform for creating, signing, and verifying agreements, with a public marketing site and a signed-in workspace for contracts, billing, and account security.",
    overview: [
      "eContract is the digital contract platform at econtract.wateen.com. The public homepage presents Dubai’s Trusted Digital Contract Platform, with UAE Pass and blockchain badges, endorsement logos, and a path to pricing, login, or Get Started.",
      "After sign-in, the workspace opens a contract dashboard with Create Contract, My Contracts, Billing, Subscription, Documents, and Settings. A new contract starts from an uploaded Word file or a blank draft, then collects details and invited parties before the editor, preview, and signing tools.",
    ],
    theme: "blue",
    cover: img("econtract-cover", "eContract homepage hero for Dubai’s Trusted Digital Contract Platform"),
    url: "https://econtract.wateen.com/",
    urlLabel: "Visit eContract",
    note: "This case study describes the public pages and the signed-in contract workspace at econtract.wateen.com. It does not assign a specific development role.",
    features: [
      {
        phase: "Public site",
        title: "Homepage",
        description: "The public homepage introduces the platform and leads visitors to Login or Get Started.",
        images: [img("econtract-cover", "eContract homepage hero for Dubai’s Trusted Digital Contract Platform")],
      },
      {
        phase: "Public site",
        title: "Why Go Digital",
        description: "This section compares digital contracts with traditional handling, using speed, follow-up, and security.",
        images: [img("econtract-why", "eContract Why Go Digital cards for workflow, speed, and security")],
      },
      {
        phase: "Public site",
        title: "Security and compliance",
        description: "The security banner covers certification, encryption, the blockchain record, and the audit trail.",
        images: [img("econtract-security", "eContract Enterprise Security and Compliance banner")],
      },
      {
        phase: "Public site",
        title: "Blockchain verification",
        description: "Three cards explain immutable records, real-time verification, and tamper-proof contracts.",
        images: [img("econtract-blockchain", "eContract blockchain cards for immutable records, verification, and tamper-proof contracts")],
      },
      {
        phase: "Public site",
        title: "Login",
        description: "Login starts with Individual or Enterprise, then email or phone, password, and UAE PASS, Passport, or GCC ID.",
        images: [img("econtract-login", "eContract Individual login with UAE PASS, Passport, and GCC ID")],
      },
      {
        phase: "Public site",
        title: "Get Started",
        description: "Get Started offers an Individual account or an Enterprise account for multiple users and shared billing.",
        images: [img("econtract-signup", "eContract Get Started cards for Individual and Enterprise accounts")],
      },
      {
        phase: "Public site",
        title: "Plans and pricing",
        description: "Pricing shows a monthly plan at AED 1000 and a yearly plan at AED 2000.",
        images: [img("econtract-pricing", "eContract monthly and yearly pricing cards")],
      },
      {
        phase: "Public site",
        title: "About",
        description: "About Us presents the product promise and headline figures for clients, contracts, and integrations.",
        images: [img("econtract-about", "eContract About Us hero with client, contract, integration, and review figures")],
      },
      {
        phase: "Public site",
        title: "Mission and vision",
        description: "Mission and Vision describe accessible signing and paperless contracts.",
        images: [img("econtract-about-mission", "eContract Mission and Vision panels")],
      },
      {
        phase: "Public site",
        title: "Contact",
        description: "Contact Us lists support details and a message form for sales or help.",
        images: [img("econtract-contact", "eContract contact page with support details and message form")],
      },
      {
        phase: "Enterprise signup",
        title: "Enterprise details",
        description: "Enterprise signup starts with the company name, trade license, country, website, and email code.",
        images: [img("econtract-enterprise-details", "eContract enterprise details form for name, trade license, country, website, and email")],
      },
      {
        phase: "Enterprise signup",
        title: "Initiator identity",
        description: "The initiator then confirms a GCC ID, sets a password, and completes reCAPTCHA.",
        images: [img("econtract-enterprise-identity", "eContract initiator identity step with GCC ID, password, and reCAPTCHA")],
      },
      {
        phase: "Enterprise signup",
        title: "Video self-validation",
        description: "Self verification asks the initiator to record or upload a short video before continuing.",
        images: [img("econtract-enterprise-video", "eContract video self-validation step")],
      },
      {
        phase: "Enterprise signup",
        title: "Company verification",
        description: "After signup, the enterprise dashboard waits on Verify Your Company before full access.",
        images: [img("econtract-enterprise-dashboard", "eContract enterprise dashboard asking to verify the company")],
      },
      {
        phase: "Enterprise signup",
        title: "Verification agent",
        description: "Contact Verification Agent starts a live-session search. The account can cancel and verify later.",
        images: [img("econtract-enterprise-agent", "eContract verification agent search while the live session is prepared")],
      },
      {
        phase: "Contract workspace",
        title: "Account verification",
        description: "After login, Verify Your Account asks for the email code before the workspace opens.",
        images: [img("econtract-verify", "eContract Verify Your Account screen")],
      },
      {
        phase: "Contract workspace",
        title: "Dashboard",
        description: "The dashboard shows contract totals, draft contracts, and the workspace sidebar.",
        images: [img("econtract-dashboard", "eContract signed-in dashboard with contract totals, draft list, and pagination")],
      },
      {
        phase: "Contract workspace",
        title: "Create a contract",
        description: "A new contract starts from a Word upload or a blank draft.",
        images: [img("econtract-create", "eContract create document step with Word upload or start from scratch")],
      },
      {
        phase: "Contract workspace",
        title: "Contract details",
        description: "Contract Details collects the name, category, jurisdiction, and validation dates.",
        images: [img("econtract-details", "eContract contract details form for name, category, jurisdiction, and dates")],
      },
      {
        phase: "Contract workspace",
        title: "Invite users",
        description: "Invite Users adds a party by email and role before the contract is created.",
        images: [img("econtract-invite", "eContract invite users step with party email and role")],
      },
      {
        phase: "Contract workspace",
        title: "Contract editor",
        description: "The editor holds the draft, formatting tools, and signing options.",
        images: [img("econtract-editor", "eContract editor with formatting toolbar and document tools")],
      },
      {
        phase: "Contract workspace",
        title: "Preview and signing",
        description: "Preview shows the contract details, comments, amendments, and the signature.",
        images: [img("econtract-preview", "eContract preview with contract information, comments, and signature")],
      },
      {
        phase: "Billing and account",
        title: "Billing",
        description: "Billing shows the saved payment method and the payment history.",
        images: [img("econtract-billing-history", "eContract billing page with payment methods and history")],
      },
      {
        phase: "Billing and account",
        title: "Add a billing method",
        description: "A billing method can be a card, Google Pay, or Apple Pay.",
        images: [img("econtract-billing", "eContract Add Billing Method form for card, Google Pay, or Apple Pay")],
      },
      {
        phase: "Billing and account",
        title: "Current subscription",
        description: "Subscription shows the active plan and the plan history.",
        images: [img("econtract-subscription-current", "eContract current subscription and plan history")],
      },
      {
        phase: "Billing and account",
        title: "Choose a plan",
        description: "View Subscription Plan offers the yearly and monthly options.",
        images: [img("econtract-subscription", "eContract subscription plans for yearly and monthly access")],
      },
      {
        phase: "Billing and account",
        title: "Select a card",
        description: "Checkout selects the card or wallet that will be charged.",
        images: [img("econtract-select-card", "eContract select billing card step")],
      },
      {
        phase: "Billing and account",
        title: "Review payment",
        description: "Review Payment confirms the billing cycle, VAT, and total before payment.",
        images: [img("econtract-review-payment", "eContract payment review with billing cycle, VAT, and total")],
      },
      {
        phase: "Billing and account",
        title: "Documents",
        description: "Documents lists identity proofs such as video self-validation and passport or GCC ID.",
        images: [img("econtract-documents", "eContract documents page with video self-validation and passport or GCC ID")],
      },
      {
        phase: "Billing and account",
        title: "Profile",
        description: "My Profile shows the account details used across the workspace.",
        images: [img("econtract-profile", "eContract profile settings with profile information")],
      },
      {
        phase: "Billing and account",
        title: "Password and devices",
        description: "Password covers the password update and the devices currently signed in.",
        images: [img("econtract-password", "eContract password update and logged-in devices")],
      },
      {
        phase: "Billing and account",
        title: "Signature",
        description: "Signature can be uploaded, typed, or drawn.",
        images: [img("econtract-signature", "eContract settings signature screen with upload, type, or draw options")],
      },
      {
        phase: "Billing and account",
        title: "Security settings",
        description: "Settings covers two-factor authentication and language.",
        images: [img("econtract-settings", "eContract settings for two-factor authentication and language")],
      },
    ],
  },
  {
    slug: "ai-vision",
    title: "FRTZ AI Vision",
    shortTitle: "AI Vision",
    subtitle: "Enterprise computer vision platform",
    category: "Business & operations",
    summary: "A multi-tenant computer vision platform for campus monitoring, with eleven AI use cases, a 3D site map, alerts, tickets, and camera management.",
    overview: [
      "AI Vision is Wateen’s enterprise computer vision platform for Foundation Renewable & Technology Zone (FRTZ). It turns camera feeds into analytics and security alerts across a campus, covering footfall, vehicles, fire, crowds, perimeter intrusion, and drone monitoring.",
      "Administrators set up companies, branches, zones, and cameras, then choose which AI features each camera runs. Detections raise alerts and can open tickets automatically, which staff assign and resolve against SLA deadlines. Role-based access controls which menus and areas each user can see.",
    ],
    theme: "lavender",
    cover: img("aivision-login", "AI Vision sign-in page with the FRTZ and Wateen logos and the Intelligence Through Seeing headline"),
    url: "https://aivision.wateen.com/",
    urlLabel: "Open AI Vision",
    note: "AI Vision requires an authorized account. This case study covers every menu in the admin portal, with screenshots of selected pages.",
    features: [
      {
        title: "Sign-in",
        description: "The split sign-in page pairs the FRTZ and Wateen logos and the headline “Intelligence Through Seeing” with an email and password form. A toggle switches between light and dark themes.",
        points: ["OTP verification and password setup on first login", "Forgot password flow with a verification code", "Top bar with system status and the active tenant after sign-in"],
        images: [img("aivision-login", "AI Vision sign-in page with the FRTZ and Wateen logos and the Intelligence Through Seeing headline")],
      },
      {
        title: "Real-Time Analytics",
        description: "The home dashboard tracks footfall, vehicle movement, security incidents, live AI modules, alert latency, detection accuracy, camera availability, and acknowledgement time. Filters narrow it by zone, camera, module, priority, and date.",
        points: ["Overview: Site pulse, movement trends, detections by category, and a live security feed", "Trends & Insights: zone activity heatmap, operator coverage, system health, and AI suggestions", "Performance: camera health compared across sites"],
        images: [img("aivision-overview", "AI Vision Real-Time Analytics dashboard with filters, metric cards, and the Site pulse summary")],
      },
      {
        title: "3D Site Map",
        description: "An interactive 3D model of the campus places cameras, alarms, and open tickets on site. Selecting a camera opens its live stream in a movable panel with zoom and full-screen controls.",
        points: ["Fit, top-down, buildings, orbit, and wireframe views", "Theme and operations panels", "Cameras with new alarms blink on the map"],
        images: [img("aivision-site-map", "AI Vision 3D Site Map showing the campus model beside the expanded AI Intelligence menu")],
      },
      {
        title: "AI Intelligence overview",
        description: "The menu sorts eleven AI use cases into Analytics, Safety, Security, System, and Aerial. The overview page gives each analytics, safety, and security module a card with its priority and event count, followed by a seven-day chart and a live detection feed.",
        points: ["Live modules, weekly events, and open detections", "Every use case page filters by zone, camera, and time range", "Events list severity, confidence, and state"],
        images: [img("aivision-intelligence", "AI Intelligence overview with module totals and use case cards")],
      },
      {
        title: "Footfall, vehicle, and heatmap analytics",
        description: "Four analytics modules measure how people and vehicles move through the site.",
        points: ["Footfall Analytics: entries, exits, live occupancy, and movement by zone", "Peak Hour Analytics: hourly occupancy, peak windows, and weekday comparison", "Vehicle Footfall & Categorization: class mix, flow by gate, and a plate-level log", "Heatmaps Analytics: campus density overlay and dwell time from 15 minutes to monthly"],
        images: [img("aivision-heatmap", "Heatmaps Analytics with a campus density overlay and dwell distribution")],
      },
      {
        title: "Safety, security, and camera monitoring",
        description: "These modules flag events that need a response. Fire and intrusion detections are marked for escalation within 30 seconds.",
        points: ["Fire Detection: critical alerts from CCTV with event snapshots", "Crowd & Gathering Detection: live zone density in four bands", "Perimeter Intrusion Detection: armed zones and intrusion events", "After-Hours Zone Monitoring: movement outside working hours", "Obstruction Monitoring: camera health, 30-day availability, and faults"],
        images: [img("aivision-perimeter", "Perimeter Intrusion Detection with intrusion counts and armed zone status")],
      },
      {
        title: "AI drone monitoring",
        description: "Two aerial modules extend coverage beyond the fixed cameras.",
        points: ["AI Drone Intelligence: aerial perimeter sweeps, drone status, battery, and a mission log", "AI Drone Operations: surveys that check camera views for obstructions and track findings", "Drone Assets: register drones and start patrol, response, or survey missions"],
        images: [img("aivision-drone", "AI Drone Intelligence with drone status, an aerial sweep view, and a mission log")],
      },
      {
        title: "Alerts and Ticket Management",
        description: "Alerts & Notifications queues the alerts raised by AI cameras, with deadlines to acknowledge and resolve each one. When auto-ticketing is on, an alert becomes a ticket, and staff can also create tickets by hand.",
        points: ["Pending, in progress, and resolved tickets with priority and SLA", "Assign owners, update status, and add notes or attachments", "Recipient Configuration turns ticket emails on or off per user"],
        images: [img("aivision-tickets", "Ticket Management with status totals, filters, and the ticket list")],
      },
      {
        title: "Tenants and infrastructure",
        description: "Tenants holds client companies and their branches. A new FRTZ branch starts with 24 standard campus zones. Infrastructure then manages what is installed in each zone.",
        points: ["Cameras: add cameras, open live view, and enable AI features per camera", "Camera Health: automatic checks, live status, and history", "Zones: location, access type, category, and capacity", "Authorized Vehicles: vehicle categories and an approved list", "After-Hours Schedules and Hours & Shifts: monitoring windows, working hours, and rosters"],
        images: [img("aivision-zones", "Zones list for the FRTZ Karachi branch with access types and capacity")],
      },
      {
        title: "Detection config and edge nodes",
        description: "Detection Config, under AI Streams, fine-tunes how each AI feature behaves on a camera. Edge Compute Nodes shows the on-premise devices that run detection close to the cameras.",
        points: ["Footfall interval, peak-hour windows, and perimeter boundaries", "Per-camera confidence thresholds, alerts, and ticketing", "GPU, CPU, latency, and health for each edge node"],
        images: [img("aivision-edge-nodes", "Edge Compute Nodes with GPU and CPU usage for six nodes")],
      },
      {
        title: "Reports",
        description: "Four reports cover operations and accountability, and each one exports to CSV or Excel.",
        points: ["Stream Session Logs: duration, stop reason, and completion of AI streams", "Vehicle Check-In: vehicles seen by cameras or added manually", "Audit Trail: who changed what across tickets, alerts, and camera features", "Data Dump Monitor: whether data for each use case is arriving on time"],
      },
      {
        title: "Administration",
        description: "Administration controls who can use the portal and the rules each company follows.",
        points: ["User Management and Create User, with access limited to a branch, zone, or camera", "Roles with view, create, update, delete, and export permissions per menu", "LOV Manager for shared dropdown lists", "Company Policies for login rules and SLA targets by priority"],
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
