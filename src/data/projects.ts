import type { ProjectCategory, ProjectItem } from "@/types/project";

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Web Applications",
  "SaaS",
  "Dashboards",
  "Interactive Projects",
];

export const projects: ProjectItem[] = [
  {
    slug: "aookly",
    title: "Aookly",
    subtitle: "Social Media Platform",
    category: "Web Applications",
    categoryLabel: "Social Media / Web Application",
    shortDescription:
      "A modern social media platform designed to deliver social networking experiences through an interactive, responsive web application.",
    overview:
      "Aookly is a web-based social networking platform built to support community interaction, content feeds, and user connections through a clean, responsive frontend architecture.",
    objectives: [
      "Deliver an intuitive social networking interface across desktop and mobile viewports.",
      "Structure reusable UI components for feeds, connection views, and core user workflows.",
      "Maintain smooth client-side navigation and consistent visual hierarchy across modules.",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    role: "Frontend Developer",
    contributionSummary:
      "Built responsive social interface modules, reusable component architecture, and application workflows.",
    responsibilities: [
      "Developed responsive frontend screens for the home landing experience, social feed, and user connections.",
      "Implemented reusable UI components to keep layouts consistent across social modules.",
      "Integrated frontend application workflows with backend API endpoints.",
      "Refined layout responsiveness and interactive states across mobile and desktop breakpoints.",
    ],
    features: [
      "Interactive social feed interface",
      "User connections and networking views",
      "Responsive web application layout",
      "Modular component architecture for social workflows",
    ],
    userJourneys: [
      "Visitors land on the platform overview and navigate into social networking workflows.",
      "Users browse feed updates and interact with content modules seamlessly across screen sizes.",
      "Users discover and manage connections through dedicated networking views.",
    ],
    challenges: [
      "Balancing information density in social feeds while preserving clean editorial readability.",
      "Keeping component behavior consistent across multiple social views and screen widths.",
    ],
    solutions: [
      "Adopted a modular component structure with clear spacing tokens and responsive grid rules.",
      "Standardized card, action, and navigation patterns for predictable user interactions.",
    ],
    screenshots: [
      {
        src: "/images/projects/aookly/Aooklyhome.png",
        alt: "Aookly social media platform home interface",
        caption: "Aookly Home & Platform Overview",
        placeholderLabel: "Replace with Aookly project screenshot",
      },
      {
        src: "/images/projects/aookly/Aooklyfeed.png",
        alt: "Aookly social feed interface",
        caption: "Interactive Social Feed View",
        placeholderLabel: "Replace with Aookly feed screenshot",
      },
      {
        src: "/images/projects/aookly/Aooklyconnections.png",
        alt: "Aookly connections interface",
        caption: "User Connections & Networking View",
        placeholderLabel: "Replace with Aookly connections screenshot",
      },
    ],
    liveUrl: "https://aookly.com/",
    featured: true,
    status: "Live",
  },
  {
    slug: "drqure",
    title: "DrQure",
    subtitle: "Healthcare Platform",
    category: "Web Applications",
    categoryLabel: "Healthcare / Multi-Role Web Application",
    shortDescription:
      "A multi-role healthcare web platform connecting patients, doctors, and administrators through dedicated role-specific interfaces.",
    overview:
      "DrQure is a healthcare web application structured around three core user roles—User, Doctor, and Admin—each with tailored workflows, dashboards, and role-appropriate views.",
    objectives: [
      "Provide clear, approachable healthcare workflows for patients and end users.",
      "Equip doctors with focused interfaces for managing their schedules and consultations.",
      "Give administrators structured oversight through a dedicated admin dashboard.",
    ],
    technologies: ["React.js", "TypeScript", "Material UI", "REST APIs", "Role-Based Access"],
    role: "Frontend Developer",
    contributionSummary:
      "Engineered role-specific frontend interfaces for User, Doctor, and Admin experiences.",
    responsibilities: [
      "Implemented distinct frontend views and navigation flows for User, Doctor, and Admin roles.",
      "Built reusable dashboard and healthcare interface components with clear visual hierarchy.",
      "Integrated role-based access control and API-driven state on the frontend.",
      "Ensured responsive usability across desktop and mobile viewports.",
    ],
    features: [
      "Three-role architecture (User, Doctor, Admin)",
      "Dedicated patient/user booking and healthcare portal",
      "Doctor-side management interface",
      "Administrative oversight dashboard",
    ],
    userJourneys: [
      "Users navigate the patient-facing portal to explore healthcare services and manage appointments.",
      "Doctors access their dedicated interface to review and manage their clinical workflow.",
      "Administrators monitor platform operations and manage records from the admin dashboard.",
    ],
    challenges: [
      "Designing distinct, uncluttered interfaces for three different user roles without duplicating UI logic.",
      "Maintaining clear role boundaries and predictable navigation across portals.",
    ],
    solutions: [
      "Shared foundational UI primitives while tailoring layout density and actions per role.",
      "Structured role-aware routing and clear visual cues for each portal experience.",
    ],
    screenshots: [
      {
        src: "/images/projects/drqure healthcare/drqureapp.png",
        alt: "DrQure healthcare platform overview",
        caption: "DrQure Platform Overview",
        placeholderLabel: "Replace with DrQure overview screenshot",
      },
      {
        src: "/images/projects/drqure healthcare/patient.png",
        alt: "DrQure user and patient experience interface",
        caption: "User / Patient Portal",
        placeholderLabel: "Replace with DrQure User role screenshot",
      },
      {
        src: "/images/projects/drqure healthcare/doctorqure.png",
        alt: "DrQure doctor interface",
        caption: "Doctor Portal Interface",
        placeholderLabel: "Replace with DrQure Doctor role screenshot",
      },
      {
        src: "/images/projects/drqure healthcare/Admindashboard.png",
        alt: "DrQure admin dashboard interface",
        caption: "Admin Dashboard",
        placeholderLabel: "Replace with DrQure Admin role screenshot",
      },
    ],
    rolePanels: [
      {
        role: "User",
        title: "User / Patient Experience",
        description:
          "Clean, accessible interface allowing users to explore healthcare services and navigate patient workflows with clarity.",
        highlights: [
          "Patient-facing navigation and service discovery",
          "Responsive layout optimized for quick access",
          "Clear status and appointment-oriented views",
        ],
        screenshot: {
          src: "/images/projects/drqure healthcare/patient.png",
          alt: "DrQure user portal",
          caption: "User Portal Experience",
          placeholderLabel: "Replace with DrQure User screenshot",
        },
      },
      {
        role: "Doctor",
        title: "Doctor Experience",
        description:
          "Focused workspace built for doctors to review schedules, manage consultations, and handle day-to-day clinical tasks.",
        highlights: [
          "Role-specific workspace layout",
          "Structured schedule and consultation views",
          "Streamlined actions for daily workflows",
        ],
        screenshot: {
          src: "/images/projects/drqure healthcare/doctorqure.png",
          alt: "DrQure doctor portal",
          caption: "Doctor Portal Experience",
          placeholderLabel: "Replace with DrQure Doctor screenshot",
        },
      },
      {
        role: "Admin",
        title: "Admin Experience",
        description:
          "Administrative control panel providing structured oversight across platform entities and operational workflows.",
        highlights: [
          "Centralized administrative dashboard",
          "Role-restricted operational views",
          "Structured data tables and management controls",
        ],
        screenshot: {
          src: "/images/projects/drqure healthcare/Admindashboard.png",
          alt: "DrQure admin dashboard",
          caption: "Admin Dashboard Experience",
          placeholderLabel: "Replace with DrQure Admin screenshot",
        },
      },
    ],
    liveUrl: "https://drqure.com/",
    featured: true,
    status: "Live",
  },
  {
    slug: "apex-saas",
    title: "Apex SaaS",
    subtitle: "Business Management Platform",
    category: "SaaS",
    categoryLabel: "SaaS / Business Management",
    shortDescription:
      "A comprehensive SaaS business management application featuring invoice and estimate workflows, automated tax calculations, PDF generation, and analytics.",
    overview:
      "Apex SaaS is a production business management platform developed to streamline invoicing, estimates, inventory, customer reviews, and operational analytics through data-driven React interfaces.",
    objectives: [
      "Streamline invoice and estimate creation with automated tax calculations and PDF export.",
      "Provide reliable client-side state synchronization and caching for data-heavy business workflows.",
      "Integrate product analytics and session replay to understand user behavior and refine UX.",
    ],
    technologies: [
      "React.js",
      "Material UI",
      "Redux",
      "TanStack Query",
      "TanStack Router",
      "REST APIs",
      "PostHog",
    ],
    role: "Software Engineer (Frontend)",
    contributionSummary:
      "Built invoice & estimate modules, tax calculation UI, PDF workflows, reviews management, and analytics integration.",
    responsibilities: [
      "Developed invoice and estimate management interfaces with automated tax calculation logic.",
      "Implemented PDF generation workflows for client-ready business documents.",
      "Built customer reviews management views and reusable Material UI components.",
      "Integrated TanStack Query, Redux, and TanStack Router with REST APIs for predictable state management.",
      "Connected PostHog analytics and session replay to support product insights.",
    ],
    features: [
      "Invoice Management & Estimate Management",
      "Automated Tax Calculations",
      "PDF Generation Workflows",
      "Customer Reviews Management",
      "PostHog Analytics & Session Replay",
      "Inventory & Service Workflow Views",
    ],
    userJourneys: [
      "Business operators create estimates, convert them into invoices with automated tax breakdowns, and export PDFs.",
      "Teams track inventory items and manage customer reviews from unified SaaS views.",
      "Product teams inspect PostHog analytics and session replays to identify workflow friction.",
    ],
    challenges: [
      "Managing complex form state, line-item tax calculations, and server synchronization without UI lag.",
      "Keeping multi-module navigation fast and type-safe across business workflows.",
    ],
    solutions: [
      "Combined TanStack Query for server-state caching with Redux for shared application state.",
      "Used TanStack Router and modular Material UI components to standardize layouts and forms.",
    ],
    screenshots: [
      {
        src: "/images/projects/apex-saas/apexmechanic.png",
        alt: "Apex SaaS business management interface",
        caption: "Apex SaaS Business Management Workspace",
        placeholderLabel: "Replace with Apex SaaS screenshot",
      },
      {
        src: "/images/projects/apex-saas/inventory.png",
        alt: "Apex SaaS inventory management interface",
        caption: "Inventory & Operations View",
        placeholderLabel: "Replace with Apex SaaS inventory screenshot",
      },
    ],
    featured: true,
    status: "Production",
  },
  {
    slug: "apex-admin",
    title: "Apex Admin Panel",
    subtitle: "Administrative Control Dashboard",
    category: "Dashboards",
    categoryLabel: "Admin Dashboard / Access Control",
    shortDescription:
      "An administrative dashboard built for managing shops, service categories, vehicles, approval workflows, and two-factor authentication.",
    overview:
      "Apex Admin Panel provides internal administrators with secure, structured tools to oversee shops, categorize services, manage vehicle records, and process approval workflows.",
    objectives: [
      "Enforce secure administrative access with two-factor authentication flows.",
      "Centralize shop, service category, and vehicle management in one cohesive dashboard.",
      "Provide clear approval queues for operational governance.",
    ],
    technologies: ["React.js", "Material UI", "Redux", "TanStack Query", "REST APIs"],
    role: "Software Engineer (Frontend)",
    contributionSummary:
      "Implemented 2FA flows, shop & vehicle management tables, service categories, and approval workflows.",
    responsibilities: [
      "Built frontend interfaces for Two-Factor Authentication (2FA) verification.",
      "Developed CRUD and filtering interfaces for Shop Management, Service Categories, and Vehicle Management.",
      "Implemented structured approval workflow views with clear status indicators.",
    ],
    features: [
      "Two-Factor Authentication (2FA)",
      "Shop Management",
      "Service Categories Configuration",
      "Vehicle Management",
      "Multi-step Approval Workflows",
    ],
    userJourneys: [
      "Administrators sign in and complete two-factor authentication before accessing operational controls.",
      "Admins review pending shop or service requests and process approvals.",
      "Operators maintain service categories and vehicle records across the platform.",
    ],
    challenges: [
      "Presenting dense administrative entities and approval states without overwhelming operators.",
    ],
    solutions: [
      "Organized modules into clear dashboard views with consistent status badges and validation feedback.",
    ],
    screenshots: [
      {
        alt: "Apex Admin Panel dashboard placeholder",
        caption: "Administrative Dashboard & Approval Workflows",
        placeholderLabel: "Replace with Apex Admin Panel screenshot",
      },
    ],
    featured: false,
    status: "Internal Tool",
  },
  {
    slug: "project-management",
    title: "Project Management Dashboard",
    subtitle: "Operations & Workforce Management System",
    category: "Dashboards",
    categoryLabel: "Enterprise Dashboard / Internal System",
    shortDescription:
      "A role-based operations dashboard covering attendance, leave, extra work reports, sales inquiries, recruitment, inventory, and growth analytics.",
    overview:
      "A full-featured internal operations and project management dashboard built with React.js, Vite, TypeScript, TanStack Query, TanStack Router, and Shadcn UI to unify workforce and business operations.",
    objectives: [
      "Enforce role-based authentication and granular user permissions across modules.",
      "Unify HR, operations, sales inquiries, inventory, and transaction logs in a single workspace.",
      "Deliver fast, type-safe navigation and accessible UI components using Shadcn UI.",
    ],
    technologies: [
      "React.js",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "TanStack Router",
      "Shadcn UI",
    ],
    role: "Frontend Developer",
    contributionSummary:
      "Architected modular dashboard views with role-based permissions, TanStack Router, and Shadcn UI.",
    responsibilities: [
      "Implemented role-based authentication guards and permission-aware navigation.",
      "Built modules for Attendance Management, Leave Management, and Daily Extra Work Reports.",
      "Developed interfaces for Sales Inquiry Management, Recruitment, Operations, and Infrastructure.",
      "Created Inventory Management, Transaction Logs, and Growth Analytics views.",
    ],
    features: [
      "Role-based authentication & user permissions",
      "Attendance, Leave & Daily Extra Work Reports",
      "Sales Inquiry Management & Recruitment",
      "Operations, Infrastructure & Inventory Management",
      "Transaction Logs & Growth Analytics",
    ],
    userJourneys: [
      "Employees log attendance, submit leave requests, and file daily extra work reports.",
      "Managers review operational queues, recruitment pipelines, and sales inquiries.",
      "Leadership monitors transaction logs and growth analytics based on assigned permissions.",
    ],
    challenges: [
      "Scaling a large multi-module dashboard while keeping navigation intuitive and code maintainable.",
    ],
    solutions: [
      "Leveraged TypeScript, TanStack Router, and reusable Shadcn UI primitives for consistent, modular screens.",
    ],
    screenshots: [
      {
        alt: "Project Management Dashboard placeholder",
        caption: "Role-Based Operations & Analytics Workspace",
        placeholderLabel: "Replace with Project Management Dashboard screenshot",
      },
    ],
    featured: false,
    status: "Internal Tool",
  },
  {
    slug: "memory-game",
    title: "Memory Flip Card Game",
    subtitle: "Interactive React Application",
    category: "Interactive Projects",
    categoryLabel: "Interactive Project / React Hooks",
    shortDescription:
      "An interactive card-matching game built with React.js and React Hooks featuring randomized shuffling, state management, and smooth flip animations.",
    overview:
      "A responsive, browser-based Memory Flip Card Game focused on clean React state management, randomized deck shuffling, and smooth card-flip transitions.",
    objectives: [
      "Practice clean, predictable game-state management using React Hooks.",
      "Deliver smooth, responsive card-flip animations across mobile and desktop screens.",
      "Handle match detection, turn locking, and game reset cleanly.",
    ],
    technologies: ["React.js", "React Hooks", "CSS3", "Responsive UI"],
    role: "Frontend Developer",
    contributionSummary:
      "Designed and implemented game state logic, randomized card shuffling, and flip animations.",
    responsibilities: [
      "Implemented Fisher-Yates style randomized card shuffling on game start and reset.",
      "Managed flipped cards, matched pairs, and move state using React Hooks.",
      "Styled responsive card grids and smooth CSS flip transitions.",
    ],
    features: [
      "Randomized card shuffling",
      "Hook-driven game-state management",
      "Smooth card flip animations",
      "Responsive gameplay across viewports",
    ],
    userJourneys: [
      "Players start a round with a freshly shuffled grid of face-down cards.",
      "Players flip two cards at a time to find matching pairs with immediate visual feedback.",
      "Players can reset and replay at any time.",
    ],
    challenges: [
      "Preventing rapid multi-clicks from breaking turn comparison logic during flip animations.",
    ],
    solutions: [
      "Added explicit turn-lock state while two cards are being evaluated.",
    ],
    screenshots: [
      {
        alt: "Memory Flip Card Game placeholder",
        caption: "Interactive Card Grid & Flip Gameplay",
        placeholderLabel: "Replace with Memory Flip Card Game screenshot",
      },
    ],
    featured: false,
    status: "Interactive Demo",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  const previous = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0];
  return { previous, next };
}
