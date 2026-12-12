"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import { navItems } from "@/data/navigation";
import { ResumeDownloadButton } from "@/components/ui/resume-download-button";
import { cn } from "cn";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({ isOpen, onClose, activeSection }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="fixed inset-0 bg-[#202923]/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[#E4E5DB] bg-[#F7F5EF] p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E4E5DB] pb-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 font-heading text-lg font-semibold text-[#174C3C]"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-[#174C3C] font-mono text-sm font-semibold text-[#FFFEFA]">
              YP
            </span>
            <span>Yami Patel</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex size-9 items-center justify-center rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] text-[#202923] transition-colors hover:bg-[#E8EFE8] hover:text-[#174C3C]"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-1.5" aria-label="Mobile links">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors",
                  isActive
                    ? "bg-[#E8EFE8] text-[#174C3C]"
                    : "text-[#202923] hover:bg-[#F0EEE5]"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="size-1.5 rounded-full bg-[#174C3C]" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#E4E5DB] pt-5">
          <ResumeDownloadButton variant="outline" className="w-full" />
          <Link
            href="/#contact"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2.5 text-sm font-medium text-[#FFFEFA] transition-colors hover:bg-[#286B53]"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
