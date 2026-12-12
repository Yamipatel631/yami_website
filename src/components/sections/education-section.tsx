import { GraduationCap, Award, Calendar } from "lucide-react";
import { educationList, certificationsList } from "@/data/education";
import { FadeIn } from "@/components/animations/fade-in";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[#E4E5DB] bg-[#F0EEE5]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Academic Background &amp; Credentials
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
            Education &amp; Certifications.
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Education */}
          <FadeIn delay={0.06} className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              <GraduationCap className="size-4" />
              <span>Education</span>
            </h3>

            <div className="grid gap-4">
              {educationList.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 shadow-2xs"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-heading text-lg font-semibold text-[#202923]">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#174C3C]">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#68736B]">
                      <Calendar className="size-3.5 text-[#174C3C]" />
                      {edu.duration}
                    </span>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#E4E5DB] bg-[#F7F5EF] px-3 py-1.5 font-mono text-xs text-[#202923]">
                    <span className="text-[#68736B]">{edu.metricLabel}:</span>
                    <span className="font-semibold text-[#174C3C]">{edu.metricValue}</span>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>

          {/* Certifications */}
          <FadeIn delay={0.12} className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
              <Award className="size-4" />
              <span>Certifications</span>
            </h3>

            <div className="grid gap-4">
              {certificationsList.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#174C3C]">
                      <Award className="size-4" />
                    </div>
                    <div>
                      <h4 className="font-heading text-base font-semibold text-[#202923]">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#68736B]">{cert.issuer}</p>
                      {cert.date && (
                        <p className="mt-2 font-mono text-xs text-[#929B91]">
                          Date listed: {cert.date}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
