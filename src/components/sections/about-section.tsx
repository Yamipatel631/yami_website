import { MapPin, Briefcase, Code2, Sparkles, Compass } from "lucide-react";
import { profile } from "@/data/profile";
import { FadeIn } from "@/components/animations/fade-in";
import { ResumeDownloadButton } from "@/components/ui/resume-download-button";

const infoItems = [
  { label: "Role", value: profile.aboutDetails.role, icon: Briefcase },
  { label: "Location", value: profile.aboutDetails.location, icon: MapPin },
  { label: "Primary Focus", value: profile.aboutDetails.primaryFocus, icon: Code2 },
  { label: "Additional Knowledge", value: profile.aboutDetails.additionalKnowledge, icon: Sparkles },
  { label: "Work Preference", value: profile.aboutDetails.workPreference, icon: Compass },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#E4E5DB] bg-[#F0EEE5]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            About Me
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
            More Than Just Writing Code.
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <FadeIn delay={0.08} className="space-y-5 lg:col-span-7">
            {profile.introduction.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-[#68736B] sm:text-[17px]">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5">
                <h3 className="font-heading text-base font-semibold text-[#202923]">
                  Development Philosophy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68736B]">
                  I focus on writing readable, modular TypeScript and React code, keeping
                  components reusable, and ensuring interfaces stay fast and predictable as
                  products grow.
                </p>
              </div>
              <div className="rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5">
                <h3 className="font-heading text-base font-semibold text-[#202923]">
                  Problem-Solving &amp; UI/UX
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68736B]">
                  I enjoy breaking complex product requirements into clear user flows,
                  bridging Figma concepts with production interfaces while continuously learning
                  modern frontend practices.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <ResumeDownloadButton variant="primary" />
            </div>
          </FadeIn>

          {/* Compact Information Panel */}
          <FadeIn delay={0.14} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-xs sm:p-7">
              <div className="flex items-center justify-between border-b border-[#E4E5DB] pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                  Developer Snapshot
                </span>
                <span className="rounded-full bg-[#E8EFE8] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#174C3C]">
                  Open to Work
                </span>
              </div>

              <dl className="mt-5 space-y-4">
                {infoItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 border-b border-[#E4E5DB]/60 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#174C3C]">
                        <Icon className="size-4" />
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-[#929B91]">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-[#202923]">
                          {item.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
