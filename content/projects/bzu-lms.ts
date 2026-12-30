import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
});
