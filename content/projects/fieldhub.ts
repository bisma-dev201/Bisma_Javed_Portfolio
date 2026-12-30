import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
});
