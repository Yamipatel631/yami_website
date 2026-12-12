import Link from "next/link";
import { Mail, MapPin, MessageCircle, ExternalLink, ArrowUpRight } from "lucide-react";
import { profile, getWhatsAppUrl } from "@/data/profile";
import { navItems } from "@/data/navigation";
import { ResumeDownloadButton } from "@/components/ui/resume-download-button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E5DB] bg-[#F0EEE5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#174C3C] font-mono text-sm font-semibold text-[#FFFEFA]">
                {profile.initials}
              </span>
              <div>
                <p className="font-heading text-base font-semibold text-[#202923]">
                  {profile.fullName}
                </p>
                <p className="text-xs text-[#68736B]">{profile.professionalTitle}</p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#68736B]">
              {profile.professionalHeadline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ResumeDownloadButton variant="outline" />
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#174C3C] px-4 py-2.5 text-sm font-medium text-[#FFFEFA] transition-colors hover:bg-[#286B53]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#68736B] transition-colors hover:text-[#174C3C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-[#68736B] transition-colors hover:text-[#174C3C]"
                >
                  All Case Studies
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#68736B]">
              <li>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#174C3C]"
                >
                  <Mail className="size-4 text-[#174C3C]" />
                  <span>{profile.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#174C3C]"
                >
                  <MessageCircle className="size-4 text-[#174C3C]" />
                  <span>WhatsApp: {profile.contact.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-[#174C3C]" />
                <span>{profile.contact.location}</span>
              </li>
              {profile.contact.linkedinUrl && (
                <li>
                  <a
                    href={profile.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#174C3C] underline-offset-4 hover:underline"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E4E5DB] pt-6 text-xs text-[#929B91] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profile.fullName}. Built with Next.js, TypeScript & Tailwind CSS.
          </p>
          <p>{profile.contact.availability}</p>
        </div>
      </div>
    </footer>
  );
}
