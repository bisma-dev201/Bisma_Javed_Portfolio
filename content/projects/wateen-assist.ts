import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
  galleryRatio: "1920 / 1002",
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
});
