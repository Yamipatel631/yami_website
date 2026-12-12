"use client";

import { useState } from "react";
import { Download, FileWarning } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "cn";

interface ResumeDownloadButtonProps {
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  label?: string;
}

export function ResumeDownloadButton({
  variant = "outline",
  className,
  label = "Download Resume",
}: ResumeDownloadButtonProps) {
  const [unavailable, setUnavailable] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      const response = await fetch(profile.resume.path, { method: "HEAD" });
      if (!response.ok) {
        e.preventDefault();
        setUnavailable(true);
      }
    } catch {
      // Allow browser to attempt download if HEAD is blocked, or show fallback
    }
  };

  if (unavailable) {
    return (
      <a
        href={`mailto:${profile.contact.email}?subject=${encodeURIComponent("Resume Request - Yami Patel")}`}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] px-4 py-2.5 text-sm font-medium text-[#174C3C] transition-colors hover:bg-[#E8EFE8]",
          className
        )}
        title="Resume PDF unavailable — request via email"
      >
        <FileWarning className="size-4 shrink-0" />
        <span>Request Resume via Email</span>
      </a>
    );
  }

  const baseStyles =
    variant === "primary"
      ? "bg-[#174C3C] text-[#FFFEFA] hover:bg-[#286B53] border-transparent"
      : variant === "ghost"
      ? "bg-transparent text-[#202923] hover:bg-[#E8EFE8] hover:text-[#174C3C] border-transparent"
      : "border-[#E4E5DB] bg-[#FFFEFA] text-[#202923] hover:bg-[#E8EFE8] hover:text-[#174C3C] hover:border-[#C5D5C5]";

  return (
    <a
      href={profile.resume.path}
      download={profile.resume.filename}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]",
        baseStyles,
        className
      )}
    >
      <Download className="size-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
