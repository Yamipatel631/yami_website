import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validations";
import { profile } from "@/data/profile";

export interface EmailSendResult {
  ok: boolean;
  configured: boolean;
  message: string;
}

export async function sendContactEmail(
  payload: ContactFormValues
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_EMAIL?.trim() || profile.contact.email;
  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey) {
    const isDev = process.env.NODE_ENV === "development";
    return {
      ok: false,
      configured: false,
      message: isDev
        ? "Email delivery is not configured yet. Add RESEND_API_KEY and CONTACT_EMAIL in .env.local to enable form delivery, or reach out directly via email or WhatsApp."
        : "Direct form delivery is temporarily unavailable. Please reach out directly via email or WhatsApp.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      replyTo: payload.email,
      subject: `Portfolio Inquiry: ${payload.projectType} — ${payload.fullName}`,
      text: [
        `New portfolio inquiry from ${payload.fullName}`,
        `Email: ${payload.email}`,
        `Project Type: ${payload.projectType}`,
        `Budget Range: ${payload.budgetRange || "Not specified"}`,
        "",
        "Project Description:",
        payload.projectDescription,
      ].join("\n"),
    });

    if (error) {
      return {
        ok: false,
        configured: true,
        message: "We could not send your message right now. Please try email or WhatsApp directly.",
      };
    }

    return {
      ok: true,
      configured: true,
      message: "Thank you for reaching out. Your message has been delivered to Yami Patel.",
    };
  } catch {
    return {
      ok: false,
      configured: true,
      message: "An unexpected error occurred while sending your message. Please use email or WhatsApp directly.",
    };
  }
}
