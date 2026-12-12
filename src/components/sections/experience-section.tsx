import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/experience";
import { FadeIn } from "@/components/animations/fade-in";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#E4E5DB] bg-[#F0EEE5]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Professional Experience
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
            Where I&apos;ve Built &amp; Contributed.
          </h2>
        </FadeIn>

        <div className="mt-10 space-y-8">
          {experiences.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.08}>
              <div className="relative pl-6 sm:pl-8">
                {/* Vertical timeline line & node */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[7px] top-2 w-px bg-[#C5D5C5]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 flex size-4 items-center justify-center rounded-full border-2 border-[#174C3C] bg-[#FFFEFA]"
                >
                  <span className="size-1.5 rounded-full bg-[#174C3C]" />
                </span>

                <article className="rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-xs sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E4E5DB] pb-5 md:flex-row md:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EFE8] px-3 py-1 font-mono text-[11px] font-medium text-[#174C3C]">
                        <Briefcase className="size-3.5" />
                        <span>{exp.employmentType}</span>
                      </div>
                      <h3 className="mt-3 font-heading text-xl font-bold text-[#202923] sm:text-2xl">
                        {exp.position}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#174C3C]">{exp.company}</p>
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm text-[#68736B] md:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#202923]">
                        <Calendar className="size-3.5 text-[#174C3C]" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <MapPin className="size-3.5 text-[#174C3C]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#68736B] sm:text-base">
                    {exp.summary}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202923]"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#174C3C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E4E5DB] pt-5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E4E5DB] bg-[#F7F5EF] px-2.5 py-1 font-mono text-xs text-[#68736B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
