"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ResumeDownloadButton } from "@/components/ui/resume-download-button";
import { cn } from "cn";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionIds = useMemo(() => navItems.map((item) => item.sectionId), []);
  const observedSection = useActiveSection(sectionIds, "home");
  const activeSection = isHome
    ? observedSection
    : pathname.startsWith("/projects")
    ? "projects"
    : "";

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-[#E4E5DB] bg-[#F7F5EF]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(23,76,60,0.04)]"
            : "border-b border-transparent bg-[#F7F5EF]/80 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
            aria-label="Yami Patel - Home"
          >
            <span className="flex size-9 items-center justify-center rounded-lg border border-[#174C3C]/15 bg-[#174C3C] font-mono text-sm font-semibold tracking-tight text-[#FFFEFA] transition-transform duration-200 group-hover:-translate-y-0.5">
              YP
            </span>
            <span className="hidden font-heading text-base font-semibold text-[#202923] sm:inline">
              Yami Patel
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]",
                    isActive
                      ? "bg-[#E8EFE8] text-[#174C3C]"
                      : "text-[#68736B] hover:bg-[#F0EEE5] hover:text-[#202923]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <ResumeDownloadButton
              variant="ghost"
              label="Resume"
              className="px-3 py-1.5 text-xs font-medium"
            />
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#174C3C] px-4 py-2 text-sm font-medium text-[#FFFEFA] shadow-xs transition-all duration-200 hover:bg-[#286B53] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5EF]"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] text-[#202923] transition-colors hover:bg-[#E8EFE8] hover:text-[#174C3C] md:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
