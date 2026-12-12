import Link from "next/link";
import {
  Globe,
  Code2,
  Layers,
  LayoutDashboard,
  Smartphone,
  PenTool,
  Sparkles,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/services";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

const iconMap: Record<ServiceItem["iconName"], typeof Globe> = {
  Globe,
  Code2,
  Layers,
  LayoutDashboard,
  Smartphone,
  PenTool,
  Sparkles,
};

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-[#E4E5DB] bg-[#F0EEE5]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Services
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
              How I Can Help Your Business.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#68736B]">
              Practical frontend engineering and UI implementation tailored for startups,
              agencies, and growing businesses.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <StaggerItem key={service.id}>
                <article className="flex h-full flex-col rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5D5C5] hover:shadow-sm">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#E8EFE8] text-[#174C3C]">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold text-[#202923]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#68736B]">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-[#E4E5DB]/80 pt-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#929B91]">
                      Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#202923]"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#174C3C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E4E5DB] bg-[#F7F5EF] px-2 py-0.5 font-mono text-[11px] text-[#68736B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174C3C] transition-colors hover:text-[#286B53]"
                    >
                      <span>Discuss Project</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
