import { defineProject, img } from "@/lib/projects/define";

export default defineProject({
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
});
