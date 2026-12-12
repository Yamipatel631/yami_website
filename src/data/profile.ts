import type { ProfileData } from "@/types/profile";

export const profile: ProfileData = {
  fullName: "Yami Patel",
  initials: "YP",
  professionalTitle: "Frontend Developer | React.js & Next.js Developer",
  defaultRoleHeadline: "Frontend Developer",
  experienceDuration: null,
  heroBadge: "AVAILABLE FOR FREELANCE PROJECTS",
  heroHeadlinePrefix: "Crafting ",
  heroHeadlineHighlight: "Digital Experiences",
  heroHeadlineSuffix: " That Make an Impact.",
  heroSupportingText:
    "I'm Yami Patel, a Frontend Developer specializing in React.js, Next.js, and modern web technologies. I build responsive, user-focused web applications that combine clean code with thoughtful design.",
  professionalHeadline:
    "Building Modern Digital Experiences with Clean Code and Thoughtful Design.",
  alternativeHeadline:
    "Turning Ideas Into Beautiful, Scalable Web Experiences.",
  introduction: [
    "I am a Frontend Developer passionate about building modern, responsive, and scalable web applications. I specialize in React.js, Next.js, TypeScript, and modern frontend technologies. I enjoy transforming ideas and designs into intuitive digital experiences through reusable components, clean architecture, and thoughtful interactions.",
    "I have hands-on experience working on SaaS applications, social platforms, healthcare systems, administrative dashboards, and business management solutions. I am also interested in UI/UX design and continuously improving my ability to create professional digital products.",
  ],
  aboutDetails: {
    role: "Frontend Developer",
    location: "Ahmedabad, Gujarat",
    primaryFocus: "React.js & Next.js",
    additionalKnowledge: "Node.js and UI/UX",
    workPreference: "Remote / Hybrid / Freelance",
  },
  contact: {
    email: "yamipatel310@gmail.com",
    phoneDisplay: "+91 8347640756",
    whatsappNumber: "918347640756",
    whatsappPrefilledMessage:
      "Hello Yami, I visited your portfolio and would like to discuss a web development project. Could we connect?",
    location: "Ahmedabad, Gujarat, India",
    linkedinUrl: "https://www.linkedin.com/in/yami-patel-21a0b32b2/",
    githubUrl: "",
    existingPortfolioUrl: "https://portfolio-yami.netlify.app/",
    availability: "Available for freelance projects and professional opportunities.",
  },
  resume: {
    path: "/resume/Yami-Patel-Resume.pdf",
    filename: "Yami-Patel-Resume.pdf",
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? profile.contact.whatsappPrefilledMessage;
  return `https://wa.me/${profile.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
