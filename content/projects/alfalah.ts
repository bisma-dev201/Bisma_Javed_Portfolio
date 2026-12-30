import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
  coverFit: "1024 / 504",
  galleryRatio: "1024 / 504",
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
      images: [{ ...img("alfalah-admin-home", "Alfalah Insurance admin home with overview cards and the recent customers table"), unoptimized: true }],
    },
  ],
});
