"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, Gamepad2 } from "lucide-react";
import type { ProjectItem } from "@/types/project";
import { ScreenshotFrame } from "@/components/projects/screenshot-frame";
import { cn } from "cn";

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
  priorityImage?: boolean;
}

export function ProjectCard({
  project,
  featuredLayout = false,
  priorityImage = false,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const coverScreenshot = project.screenshots[0];
  const isInteractiveGame = project.slug === "memory-game";

  return (
    <motion.article
      layout={!prefersReducedMotion}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex h-full flex-col rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 shadow-2xs transition-colors hover:border-[#C5D5C5] sm:p-6",
        featuredLayout && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
      )}
    >
      <div className={cn(featuredLayout && "lg:col-span-6")}>
        <ScreenshotFrame
          src={coverScreenshot?.src}
          alt={coverScreenshot?.alt || project.title}
          placeholderLabel={
            coverScreenshot?.placeholderLabel || `Replace with ${project.title} screenshot`
          }
          priority={priorityImage}
        />
      </div>

      <div className={cn("flex flex-1 flex-col pt-5", featuredLayout && "lg:col-span-6 lg:pt-0")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFE8] px-3 py-1 font-mono text-[11px] font-medium text-[#174C3C]">
            {isInteractiveGame && <Gamepad2 className="size-3.5" />}
            {project.categoryLabel}
          </span>
          <span className="rounded-md border border-[#E4E5DB] bg-[#F7F5EF] px-2.5 py-0.5 font-mono text-[11px] text-[#68736B]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-2xl font-bold text-[#202923]">
          {project.title}
          <span className="ml-2 font-normal text-[#68736B]">— {project.subtitle}</span>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#68736B] sm:text-[15px]">
          {project.shortDescription}
        </p>

        <div className="mt-4 rounded-xl border border-[#E4E5DB]/80 bg-[#F7F5EF] p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#174C3C]">
            My Contribution ({project.role})
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#202923]">
            {project.contributionSummary}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#E4E5DB] bg-[#FFFEFA] px-2.5 py-0.5 font-mono text-[11px] text-[#68736B]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2.5 text-sm font-medium text-[#FFFEFA] transition-colors hover:bg-[#286B53] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
          >
            <span>View Case Study</span>
            <ArrowRight className="size-4" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] px-4 py-2.5 text-sm font-medium text-[#202923] transition-colors hover:border-[#C5D5C5] hover:bg-[#E8EFE8] hover:text-[#174C3C]"
            >
              <span>Live Project</span>
              <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
