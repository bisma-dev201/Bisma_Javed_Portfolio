import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
  galleryRatio: "1920 / 1002",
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
});
