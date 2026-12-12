export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  iconName:
    | "Globe"
    | "Code2"
    | "Layers"
    | "LayoutDashboard"
    | "Smartphone"
    | "PenTool"
    | "Sparkles";
}

export const services: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Responsive business websites, landing pages, and personal websites built for clarity, speed, and conversion.",
    deliverables: [
      "Responsive multi-section or multi-page website",
      "SEO metadata & semantic HTML structure",
      "Contact form & WhatsApp integration",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "TypeScript"],
    iconName: "Globe",
  },
  {
    id: "react-nextjs-development",
    title: "React & Next.js Development",
    description:
      "Modern web applications, dashboards, and SaaS interfaces engineered with clean component architecture.",
    deliverables: [
      "Modular React / Next.js application",
      "REST API & state management integration",
      "Production-ready TypeScript codebase",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "TanStack Query", "Redux Toolkit"],
    iconName: "Code2",
  },
  {
    id: "figma-to-react",
    title: "Figma to React Development",
    description:
      "Converting Figma designs into responsive, pixel-faithful, and reusable frontend components.",
    deliverables: [
      "Faithful UI implementation from Figma frames",
      "Reusable component & design token structure",
      "Responsive behavior across mobile, tablet & desktop",
    ],
    technologies: ["Figma", "React.js", "Tailwind CSS", "Shadcn UI"],
    iconName: "Layers",
  },
  {
    id: "dashboard-development",
    title: "Dashboard Development",
    description:
      "Admin panels, management systems, and role-based interfaces tailored for operational clarity.",
    deliverables: [
      "Role-based views & permission-aware navigation",
      "Data tables, filters, and form workflows",
      "Clean state synchronization with APIs",
    ],
    technologies: ["React.js", "Material UI", "Shadcn UI", "TanStack Router"],
    iconName: "LayoutDashboard",
  },
  {
    id: "responsive-ui",
    title: "Responsive UI Development",
    description:
      "Mobile-first web interfaces and reusable design systems that feel natural on every screen size.",
    deliverables: [
      "Mobile-first responsive layouts",
      "Accessible navigation and touch-friendly controls",
      "Consistent typography and spacing system",
    ],
    technologies: ["Tailwind CSS", "CSS3", "HTML5", "Shadcn UI"],
    iconName: "Smartphone",
  },
  {
    id: "basic-ui-ux",
    title: "Basic UI/UX Design",
    description:
      "Wireframes, basic prototypes, and initial UI concepts to help clarify product structure before development.",
    deliverables: [
      "Low-to-mid fidelity wireframes",
      "Initial UI screen concepts in Figma",
      "Typography and color direction",
    ],
    technologies: ["Figma", "Wireframing", "Design Systems"],
    iconName: "PenTool",
  },
  {
    id: "interactive-web",
    title: "Interactive Web Experiences",
    description:
      "Smooth animations and modern interactions using Framer Motion without sacrificing performance or accessibility.",
    deliverables: [
      "Purposeful entrance & scroll-reveal animations",
      "Refined hover, tab, and modal transitions",
      "Reduced-motion accessibility support",
    ],
    technologies: ["Framer Motion", "React.js", "Tailwind CSS"],
    iconName: "Sparkles",
  },
];
