"use client";

import type { ProjectCategory } from "@/types/project";
import { cn } from "cn";

interface ProjectFilterProps {
  categories: Array<"All" | ProjectCategory>;
  activeCategory: "All" | ProjectCategory;
  onSelect: (category: "All" | ProjectCategory) => void;
}

export function ProjectFilter({
  categories,
  activeCategory,
  onSelect,
}: ProjectFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isSelected = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category)}
            className={cn(
              "rounded-lg border px-3.5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]",
              isSelected
                ? "border-[#174C3C] bg-[#174C3C] text-[#FFFEFA] shadow-2xs"
                : "border-[#E4E5DB] bg-[#FFFEFA] text-[#68736B] hover:border-[#C5D5C5] hover:bg-[#E8EFE8] hover:text-[#174C3C]"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
