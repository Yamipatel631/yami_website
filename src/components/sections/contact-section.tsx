"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  MessageCircle,
  MapPin,
  ExternalLink,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { profile, getWhatsAppUrl } from "@/data/profile";
import {
  contactFormSchema,
  projectTypeOptions,
  budgetRangeOptions,
  type ContactFormValues,
} from "@/lib/validations";
import { FadeIn } from "@/components/animations/fade-in";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      projectType: projectTypeOptions[0],
      budgetRange: budgetRangeOptions[0],
      projectDescription: "",
      companyWebsite: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setSubmitState({
          status: "error",
          message:
            data?.message ||
            "Unable to send your message right now. Please reach out via email or WhatsApp.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Thank you! Your message has been sent to Yami Patel.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please contact via email or WhatsApp directly.",
      });
    }
  };

  return (
    <section id="contact" className="bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Get In Touch
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
            Have an Idea? Let&apos;s Build Something Great Together.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#68736B]">
            Looking for a frontend developer to bring your next web project to life?
            Let&apos;s discuss your requirements and create something meaningful.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details & WhatsApp CTA */}
          <FadeIn delay={0.06} className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-2xs sm:p-7">
              <h3 className="font-heading text-lg font-semibold text-[#202923]">
                Direct Contact Channels
              </h3>
              <p className="mt-1.5 text-sm text-[#68736B]">
                {profile.contact.availability}
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-4 transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#174C3C] text-[#FFFEFA]">
                    <Mail className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#202923]">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-4 transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8]"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#174C3C] text-[#FFFEFA]">
                    <MessageCircle className="size-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#202923]">
                      {profile.contact.phoneDisplay}
                    </p>
                    <p className="mt-0.5 text-xs text-[#174C3C]">
                      Start a WhatsApp conversation →
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#174C3C]">
                    <MapPin className="size-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#202923]">
                      {profile.contact.location}
                    </p>
                  </div>
                </div>

                {profile.contact.linkedinUrl && (
                  <a
                    href={profile.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] px-4 py-3 text-sm font-medium text-[#174C3C] transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8]"
                  >
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-2xs sm:p-8"
            >
              <h3 className="font-heading text-lg font-semibold text-[#202923]">
                Project Inquiry Form
              </h3>
              <p className="mt-1 text-sm text-[#68736B]">
                Share a few details about your project, timeline, or role.
              </p>

              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("companyWebsite")}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-[#202923]"
                  >
                    Full Name <span className="text-[#174C3C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    {...register("fullName")}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] placeholder:text-[#929B91] focus:border-[#174C3C] focus:bg-[#FFFEFA] focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#b42318]">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#202923]"
                  >
                    Email Address <span className="text-[#174C3C]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] placeholder:text-[#929B91] focus:border-[#174C3C] focus:bg-[#FFFEFA] focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#b42318]">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-medium text-[#202923]"
                  >
                    Project Type <span className="text-[#174C3C]">*</span>
                  </label>
                  <select
                    id="projectType"
                    aria-invalid={Boolean(errors.projectType)}
                    {...register("projectType")}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] focus:border-[#174C3C] focus:bg-[#FFFEFA] focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20"
                  >
                    {projectTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1 text-xs text-[#b42318]">
                      {errors.projectType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-sm font-medium text-[#202923]"
                  >
                    Budget Range{" "}
                    <span className="text-xs font-normal text-[#929B91]">(Optional)</span>
                  </label>
                  <select
                    id="budgetRange"
                    {...register("budgetRange")}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] focus:border-[#174C3C] focus:bg-[#FFFEFA] focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20"
                  >
                    {budgetRangeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="projectDescription"
                  className="block text-sm font-medium text-[#202923]"
                >
                  Project Description <span className="text-[#174C3C]">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  rows={5}
                  placeholder="Tell me about your goals, key features, timeline, or how I can help..."
                  aria-invalid={Boolean(errors.projectDescription)}
                  {...register("projectDescription")}
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] placeholder:text-[#929B91] focus:border-[#174C3C] focus:bg-[#FFFEFA] focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20"
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-[#b42318]">
                    {errors.projectDescription.message}
                  </p>
                )}
              </div>

              {submitState.status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C5D5C5] bg-[#E8EFE8] p-4 text-sm text-[#174C3C]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#b42318]/30 bg-[#b42318]/5 p-4 text-sm text-[#b42318]"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <div>
                    <p>{submitState.message}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium">
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="underline underline-offset-2"
                      >
                        Email {profile.contact.email}
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-medium text-[#FFFEFA] shadow-xs transition-colors hover:bg-[#286B53] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <span className="font-mono text-xs text-[#929B91]">
                  Protected against automated spam
                </span>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
