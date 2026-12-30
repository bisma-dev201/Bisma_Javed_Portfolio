import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
});
