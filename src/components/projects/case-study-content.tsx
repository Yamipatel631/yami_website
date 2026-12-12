import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Layers,
  Target,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import type { ProjectItem } from "@/types/project";
import { getWhatsAppUrl } from "@/data/profile";
import { ScreenshotFrame } from "@/components/projects/screenshot-frame";
import { FadeIn } from "@/components/animations/fade-in";

interface CaseStudyContentProps {
  project: ProjectItem;
  previousProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

export function CaseStudyContent({
  project,
  previousProject,
  nextProject,
}: CaseStudyContentProps) {
  const cover = project.screenshots[0];
  const galleryScreenshots = project.screenshots.slice(1);

  return (
    <article className="bg-[#F7F5EF] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] px-3.5 py-2 text-sm font-medium text-[#202923] transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8] hover:text-[#174C3C]"
          >
            <ArrowLeft className="size-4" />
            <span>All Projects</span>
          </Link>

          <span className="rounded-full bg-[#E8EFE8] px-3 py-1 font-mono text-xs font-medium text-[#174C3C]">
            {project.categoryLabel}
          </span>
        </div>

        {/* Project Introduction */}
        <FadeIn>
          <header className="mt-8">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-5xl">
              {project.title}
              <span className="block text-xl font-medium text-[#68736B] sm:mt-2 sm:text-2xl">
                {project.subtitle}
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#68736B] sm:text-lg">
              {project.shortDescription}
            </p>

            {/* Quick metadata panel */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 sm:grid-cols-3 sm:p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                  My Role
                </p>
                <p className="mt-1 text-sm font-semibold text-[#202923]">{project.role}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                  Status
                </p>
                <p className="mt-1 text-sm font-semibold text-[#174C3C]">{project.status}</p>
              </div>
              <div className="flex items-center sm:justify-end">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2.5 text-sm font-medium text-[#FFFEFA] transition-colors hover:bg-[#286B53]"
                  >
                    <span>Visit Live Application</span>
                    <ExternalLink className="size-4" />
                  </a>
                ) : (
                  <span className="rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3 py-2 font-mono text-xs text-[#68736B]">
                    Private / Internal Application
                  </span>
                )}
              </div>
            </div>
          </header>
        </FadeIn>

        {/* Cover Screenshot */}
        <FadeIn delay={0.08} className="mt-10">
          <ScreenshotFrame
            src={cover?.src}
            alt={cover?.alt || project.title}
            placeholderLabel={
              cover?.placeholderLabel || `Replace with ${project.title} cover screenshot`
            }
            caption={cover?.caption}
            priority
          />
        </FadeIn>

        {/* Overview & Objectives */}
        <FadeIn delay={0.1} className="mt-12 grid gap-8 md:grid-cols-12">
          <section className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 md:col-span-7 sm:p-7">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#202923]">
              <Layers className="size-5 text-[#174C3C]" />
              <span>Project Overview</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#68736B] sm:text-base">
              {project.overview}
            </p>

            <h3 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              My Responsibilities
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202923]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#174C3C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col justify-between rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 md:col-span-5 sm:p-7">
            <div>
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-[#202923]">
                <Target className="size-5 text-[#174C3C]" />
                <span>Product Objectives</span>
              </h2>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-3.5 text-sm leading-relaxed text-[#202923]"
                  >
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#E4E5DB] pt-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                Technology Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E4E5DB] bg-[#F7F5EF] px-2.5 py-1 font-mono text-xs text-[#202923]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Three-Role Architecture (DrQure & multi-role projects) */}
        {project.rolePanels && project.rolePanels.length > 0 && (
          <FadeIn delay={0.12} className="mt-12">
            <div className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 sm:p-8">
              <div className="border-b border-[#E4E5DB] pb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFE8] px-3 py-1 font-mono text-[11px] font-medium text-[#174C3C]">
                  <ShieldCheck className="size-3.5" />
                  <span>Three-Role Architecture</span>
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-[#202923]">
                  Role-Specific Portal Experiences
                </h2>
                <p className="mt-1.5 text-sm text-[#68736B]">
                  Dedicated frontend views and workflows tailored for User, Doctor, and Admin
                  roles.
                </p>
              </div>

              <div className="mt-8 space-y-8">
                {project.rolePanels.map((panel) => (
                  <div
                    key={panel.role}
                    className="grid items-center gap-6 rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-5 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-6">
                      <ScreenshotFrame
                        src={panel.screenshot.src}
                        alt={panel.screenshot.alt}
                        placeholderLabel={panel.screenshot.placeholderLabel}
                        caption={panel.screenshot.caption}
                      />
                    </div>
                    <div className="lg:col-span-6">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                        {panel.role} Role
                      </span>
                      <h3 className="mt-1.5 font-heading text-xl font-bold text-[#202923]">
                        {panel.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#68736B]">
                        {panel.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {panel.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-sm text-[#202923]"
                          >
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#174C3C]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* Features & User Journeys */}
        <FadeIn delay={0.14} className="mt-12 grid gap-8 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#202923]">
              Features &amp; Modules
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202923]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#174C3C]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#202923]">User Journeys</h2>
            <ol className="mt-4 space-y-3">
              {project.userJourneys.map((journey, index) => (
                <li
                  key={journey}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#68736B]"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-mono text-xs font-semibold text-[#174C3C]">
                    {index + 1}
                  </span>
                  <span>{journey}</span>
                </li>
              ))}
            </ol>
          </section>
        </FadeIn>

        {/* Challenges & Solutions */}
        <FadeIn delay={0.16} className="mt-8 grid gap-8 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E4E5DB] bg-[#F0EEE5] p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#202923]">
              Development Challenges
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="text-sm leading-relaxed text-[#68736B]"
                >
                  • {challenge}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#C5D5C5] bg-[#E8EFE8]/70 p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#174C3C]">
              Solutions Implemented
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.solutions.map((solution) => (
                <li
                  key={solution}
                  className="text-sm leading-relaxed text-[#202923]"
                >
                  • {solution}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        {/* Additional Screenshots Gallery */}
        {galleryScreenshots.length > 0 && !project.rolePanels && (
          <FadeIn delay={0.18} className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-[#202923]">
              Application Screenshots
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {galleryScreenshots.map((shot) => (
                <ScreenshotFrame
                  key={shot.caption}
                  src={shot.src}
                  alt={shot.alt}
                  placeholderLabel={shot.placeholderLabel}
                  caption={shot.caption}
                />
              ))}
            </div>
          </FadeIn>
        )}

        {/* CTA to discuss a similar project */}
        <FadeIn delay={0.2} className="mt-14">
          <div className="rounded-2xl border border-[#174C3C]/15 bg-[#174C3C] p-7 text-[#FFFEFA] sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-[#FFFEFA] sm:text-3xl">
              Need a Similar Web Application or Frontend System?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#E8EFE8] sm:text-base">
              Let&apos;s discuss your product requirements, UI workflows, and timeline.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFFEFA] px-5 py-2.5 text-sm font-semibold text-[#174C3C] transition-colors hover:bg-[#E8EFE8]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  `Hello Yami, I viewed your ${project.title} case study and would like to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#FFFEFA]/30 px-5 py-2.5 text-sm font-medium text-[#FFFEFA] transition-colors hover:bg-[#286B53]"
              >
                <MessageCircle className="size-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid gap-4 border-t border-[#E4E5DB] pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group flex flex-col rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8]/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#929B91]">
                <ArrowLeft className="size-3.5" />
                Previous Case Study
              </span>
              <span className="mt-1.5 font-heading text-base font-semibold text-[#202923] group-hover:text-[#174C3C]">
                {previousProject.title} — {previousProject.subtitle}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 text-right transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8]/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#929B91]">
                Next Case Study
                <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-1.5 font-heading text-base font-semibold text-[#202923] group-hover:text-[#174C3C]">
                {nextProject.title} — {nextProject.subtitle}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
