import { z } from "zod";

export const projectTypeOptions = [
  "Business / Portfolio Website",
  "React / Next.js Web Application",
  "SaaS / Dashboard Interface",
  "Figma to React Implementation",
  "Freelance Frontend Support",
  "Full-time / Remote Opportunity",
] as const;

export const budgetRangeOptions = [
  "Not specified",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,000",
  "$3,000+",
  "Hourly / Retainer",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  projectType: z
    .string()
    .trim()
    .min(2, "Please select a project type."),
  budgetRange: z.string().trim().optional(),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please describe your project or opportunity (at least 15 characters).")
    .max(3000, "Project description must be under 3000 characters."),
  // Honeypot field for basic server-side spam protection
  companyWebsite: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
