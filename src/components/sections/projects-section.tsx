"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/project";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ProjectCard } from "@/components/projects/project-card";
import { FadeIn } from "@/components/animations/fade-in";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const additionalProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-[#E4E5DB] bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Featured Work &amp; Case Studies
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
                Selected Projects.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#68736B]">
                Real-world SaaS platforms, multi-role healthcare systems, social web
                applications, and interactive frontend projects.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174C3C] transition-colors hover:text-[#286B53]"
            >
              <span>Browse All Projects</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="mt-8">
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        {/* Featured Projects Area */}
        {featuredProjects.length > 0 && (
          <div className="mt-10 space-y-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featuredLayout
                priorityImage={index === 0}
              />
            ))}
          </div>
        )}

        {/* Additional Projects Area */}
        {additionalProjects.length > 0 && (
          <div className="mt-14">
            {activeCategory === "All" && (
              <div className="mb-6 flex items-center justify-between border-b border-[#E4E5DB] pb-3">
                <h3 className="font-heading text-xl font-semibold text-[#202923]">
                  Additional Dashboards &amp; Interactive Projects
                </h3>
                <span className="font-mono text-xs text-[#929B91]">
                  {additionalProjects.length} projects
                </span>
              </div>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {additionalProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
