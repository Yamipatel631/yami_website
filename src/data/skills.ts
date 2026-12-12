export interface SkillItem {
  name: string;
  description: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    shortLabel: "Frontend",
    description:
      "Core web technologies I use to architect scalable, accessible, and responsive user interfaces.",
    skills: [
      {
        name: "React.js",
        description: "Component-driven architecture, hooks, and reusable UI patterns for web apps.",
      },
      {
        name: "Next.js",
        description: "App Router, server/client boundaries, SEO metadata, and production web delivery.",
      },
      {
        name: "JavaScript ES6+",
        description: "Modern async workflows, modular code, and clean functional patterns.",
      },
      {
        name: "TypeScript",
        description: "Type-safe props, API contracts, and maintainable application data models.",
      },
      {
        name: "HTML5",
        description: "Semantic document structure and accessible landmark hierarchy.",
      },
      {
        name: "CSS3",
        description: "Responsive layouts, Flexbox, Grid, and modern styling foundations.",
      },
    ],
  },
  {
    id: "styling",
    label: "Styling and UI",
    shortLabel: "Styling & UI",
    description:
      "Design systems, component libraries, and motion tools for crafting refined digital products.",
    skills: [
      {
        name: "Tailwind CSS",
        description: "Utility-first styling with consistent design tokens and responsive grids.",
      },
      {
        name: "Shadcn UI",
        description: "Accessible, composable UI primitives customized for brand consistency.",
      },
      {
        name: "Material UI",
        description: "Enterprise-ready data tables, forms, and SaaS dashboard interfaces.",
      },
      {
        name: "Framer Motion",
        description: "Purposeful page transitions, micro-interactions, and reduced-motion support.",
      },
    ],
  },
  {
    id: "state",
    label: "State Management and Data",
    shortLabel: "State & Data",
    description:
      "Predictable client state, server-state caching, routing, and API integration.",
    skills: [
      {
        name: "Redux Toolkit",
        description: "Structured global state management for multi-module web applications.",
      },
      {
        name: "TanStack Query",
        description: "Server-state fetching, caching, mutations, and background synchronization.",
      },
      {
        name: "TanStack Router",
        description: "Type-safe routing and nested dashboard navigation workflows.",
      },
      {
        name: "REST API Integration",
        description: "Connecting frontend interfaces with backend services and validation flows.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Fundamentals",
    shortLabel: "Backend",
    description:
      "Foundational backend and database knowledge supporting full-stack collaboration.",
    skills: [
      {
        name: "Node.js",
        description: "Server-side JavaScript runtime and API route fundamentals.",
      },
      {
        name: "Express.js",
        description: "Building structured REST endpoints and middleware.",
      },
      {
        name: "MongoDB",
        description: "Document-based data modeling and CRUD operations.",
      },
      {
        name: "PostgreSQL",
        description: "Relational schema understanding and structured queries.",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    shortLabel: "Tools",
    description:
      "Daily collaboration, API testing, version control, and design handoff tools.",
    skills: [
      {
        name: "Git",
        description: "Branching workflows, clean commits, and collaborative version control.",
      },
      {
        name: "GitHub",
        description: "Repository management, pull requests, and code reviews.",
      },
      {
        name: "Postman",
        description: "Testing REST API endpoints, payloads, and auth headers.",
      },
      {
        name: "Swagger",
        description: "Reading OpenAPI specifications for accurate frontend integration.",
      },
      {
        name: "Figma",
        description: "Inspecting designs, translating layouts to React, and foundational UI design.",
      },
    ],
  },
  {
    id: "deployment",
    label: "Deployment",
    shortLabel: "Deployment",
    description:
      "Platforms and containerization fundamentals for shipping production web applications.",
    skills: [
      {
        name: "Vercel",
        description: "Deploying Next.js applications with preview environments and env config.",
      },
      {
        name: "Netlify",
        description: "Hosting static and modern frontend web applications.",
      },
      {
        name: "Docker",
        description: "Foundational knowledge of containerized environments.",
        note: "Foundational knowledge",
      },
    ],
  },
];
