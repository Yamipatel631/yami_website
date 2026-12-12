export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "devstree-it-services",
    company: "Devstree IT Services Pvt. Ltd.",
    position: "Software Engineer (Frontend)",
    duration: "July 2025 – July 2026",
    location: "Ahmedabad, Gujarat, India",
    employmentType: "Full-time",
    summary:
      "Developed responsive and scalable SaaS web applications, collaborating across product modules including invoicing, appointment scheduling, analytics dashboards, and role-based access control.",
    responsibilities: [
      "Developed responsive and scalable SaaS web applications.",
      "Worked with React.js, Material UI, Redux, TanStack Query, and TanStack Router.",
      "Built reusable UI components to maintain visual consistency and development speed.",
      "Integrated REST APIs across business and operational workflows.",
      "Worked on invoice management and appointment scheduling modules.",
      "Worked on analytics dashboards for product and business visibility.",
      "Implemented authentication and role-based access control.",
      "Worked on application performance improvements.",
      "Expanded knowledge of Node.js, Express.js, MongoDB, PostgreSQL, and Docker.",
    ],
    technologies: [
      "React.js",
      "Material UI",
      "Redux",
      "TanStack Query",
      "TanStack Router",
      "REST APIs",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Docker",
    ],
  },
];
