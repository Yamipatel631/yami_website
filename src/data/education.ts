export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  metricLabel: string;
  metricValue: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const educationList: EducationItem[] = [
  {
    id: "btech-ce",
    degree: "B.Tech – Computer Engineering",
    institution: "Silver Oak University",
    duration: "August 2024 – Present",
    metricLabel: "Resume-listed Sixth Semester CGPA",
    metricValue: "9.9",
  },
  {
    id: "diploma-ce",
    degree: "Diploma – Computer Engineering",
    institution: "R. C. Technical Institute",
    duration: "May 2021 – June 2024",
    metricLabel: "CGPA",
    metricValue: "7.89",
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: "google-ai",
    title: "Google AI Professional Certificate",
    issuer: "Google",
    date: "6 April 2026",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy – Introduction to Cloud",
    issuer: "AWS Academy",
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Discovery",
    description: "Understand business requirements and project objectives.",
  },
  {
    stepNumber: "02",
    title: "Planning",
    description: "Define features, technical approach, and application structure.",
  },
  {
    stepNumber: "03",
    title: "Design",
    description: "Prepare layouts, UI components, and responsive design direction.",
  },
  {
    stepNumber: "04",
    title: "Development",
    description: "Build reusable frontend components and integrate APIs.",
  },
  {
    stepNumber: "05",
    title: "Testing",
    description: "Test responsive behavior, functionality, and user interactions.",
  },
  {
    stepNumber: "06",
    title: "Deployment",
    description: "Prepare the application for production and deployment.",
  },
];
