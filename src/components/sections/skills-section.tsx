"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Code2,
  Palette,
  Database,
  Server,
  Wrench,
  Rocket,
  CheckCircle2,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { FadeIn } from "@/components/animations/fade-in";
import { cn } from "cn";

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  styling: Palette,
  state: Database,
  backend: Server,
  tools: Wrench,
  deployment: Rocket,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(skillCategories[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeCategory =
    skillCategories.find((cat) => cat.id === activeId) ?? skillCategories[0];

  return (
    <section id="skills" className="border-b border-[#E4E5DB] bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Technical Expertise
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
              Technologies &amp; Engineering Stack.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#68736B]">
              Organized by domain—focusing on practical experience across modern frontend
              frameworks, state management, UI systems, and deployment workflows.
            </p>
          </div>
        </FadeIn>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="mt-10 flex flex-wrap gap-2"
        >
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const isSelected = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`skills-panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]",
                  isSelected
                    ? "border-[#174C3C] bg-[#174C3C] text-[#FFFEFA]"
                    : "border-[#E4E5DB] bg-[#FFFEFA] text-[#68736B] hover:border-[#C5D5C5] hover:bg-[#E8EFE8] hover:text-[#174C3C]"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Panel */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              id={`skills-panel-${activeCategory.id}`}
              role="tabpanel"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 text-sm text-[#68736B]">{activeCategory.description}</p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5D5C5] hover:bg-[#FFFEFA] hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#174C3C] transition-colors group-hover:bg-[#174C3C] group-hover:text-[#FFFEFA]">
                          <CheckCircle2 className="size-4" />
                        </span>
                        <h3 className="font-heading text-base font-semibold text-[#202923]">
                          {skill.name}
                        </h3>
                      </div>
                      {skill.note && (
                        <span className="rounded-md bg-[#F0EEE5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#68736B]">
                          {skill.note}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#68736B]">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
