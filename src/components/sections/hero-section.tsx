"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Layers, Code2, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { ResumeDownloadButton } from "@/components/ui/resume-download-button";

const floatingTechLabels = [
  { label: "React.js", position: "top-5 left-5" },
  { label: "Next.js", position: "top-6 right-5" },
  { label: "TypeScript", position: "bottom-24 left-4" },
  { label: "Tailwind CSS", position: "bottom-6 right-5" },
  { label: "Framer Motion", position: "top-1/2 -right-3 -translate-y-1/2 hidden sm:inline-flex" },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E4E5DB] bg-[#F7F5EF] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle editorial grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E4E5DB_1px,transparent_1px),linear-gradient(to_bottom,#E4E5DB_1px,transparent_1px)] bg-[size:64px_64px] opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D5C5] bg-[#FFFEFA] px-3.5 py-1.5 shadow-2xs">
              <span className="size-2 rounded-full bg-[#174C3C]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#174C3C]">
                {profile.heroBadge}
              </span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-[#202923] sm:text-5xl lg:text-[3.5rem]">
              {profile.heroHeadlinePrefix}
              <span className="text-[#174C3C]">{profile.heroHeadlineHighlight}</span>
              {profile.heroHeadlineSuffix}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#68736B] sm:text-lg">
              {profile.heroSupportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-medium text-[#FFFEFA] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#286B53] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5EF]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] px-5 py-3 text-sm font-medium text-[#202923] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5D5C5] hover:bg-[#E8EFE8] hover:text-[#174C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E4E5DB] pt-6">
              <ResumeDownloadButton variant="outline" />
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#174C3C] transition-colors hover:bg-[#E8EFE8]"
              >
                <Mail className="size-4" />
                <span>Email Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Custom Initials-Based Visual Identity */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square max-w-[430px] rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-sm">
              {/* Subtle inner geometric grid */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-xl border border-dashed border-[#C5D5C5] bg-[radial-gradient(#C5D5C5_1px,transparent_1px)] [background-size:20px_20px] opacity-60"
              />

              {/* Geometric accent circles */}
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 size-28 rounded-full border border-[#C5D5C5]/70 bg-[#E8EFE8]/40"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 size-20 rounded-2xl border border-[#E4E5DB] bg-[#F0EEE5]"
              />

              {/* Central Monogram */}
              <div className="relative flex h-full flex-col items-center justify-center">
                <div className="relative flex size-36 items-center justify-center rounded-2xl border border-[#174C3C]/15 bg-[#174C3C] shadow-md sm:size-40">
                  <span className="font-heading text-5xl font-bold tracking-tight text-[#FFFEFA] sm:text-6xl">
                    {profile.initials}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 -right-2 rounded-md border border-[#E4E5DB] bg-[#FFFEFA] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#174C3C] shadow-2xs"
                  >
                    FRONTEND
                  </span>
                </div>

                {/* Small UI representation cards */}
                <div className="mt-6 grid w-full max-w-[280px] grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] p-2.5">
                    <div className="flex items-center gap-1.5 text-[#174C3C]">
                      <Layers className="size-3.5" />
                      <span className="font-mono text-[10px] font-semibold">UI SYSTEMS</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#68736B]">
                      Reusable &amp; responsive components
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] p-2.5">
                    <div className="flex items-center gap-1.5 text-[#174C3C]">
                      <Code2 className="size-3.5" />
                      <span className="font-mono text-[10px] font-semibold">CLEAN CODE</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#68736B]">
                      TypeScript &amp; scalable state
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Technology Labels */}
              {floatingTechLabels.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.2 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute ${item.position} inline-flex items-center gap-1.5 rounded-full border border-[#E4E5DB] bg-[#FFFEFA] px-3 py-1 font-mono text-[11px] font-medium text-[#202923] shadow-xs`}
                >
                  <Sparkles className="size-3 text-[#174C3C]" />
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
