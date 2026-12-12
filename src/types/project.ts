export type ProjectCategory =
  | "Web Applications"
  | "SaaS"
  | "Dashboards"
  | "Interactive Projects";

export interface ProjectScreenshot {
  src?: string;
  alt: string;
  caption: string;
  placeholderLabel: string;
}

export interface ProjectRolePanel {
  role: "User" | "Doctor" | "Admin";
  title: string;
  description: string;
  highlights: string[];
  screenshot: ProjectScreenshot;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  objectives: string[];
  technologies: string[];
  role: string;
  contributionSummary: string;
  responsibilities: string[];
  features: string[];
  userJourneys: string[];
  challenges: string[];
  solutions: string[];
  screenshots: ProjectScreenshot[];
  rolePanels?: ProjectRolePanel[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  status: "Live" | "Production" | "Internal Tool" | "Interactive Demo";
}
