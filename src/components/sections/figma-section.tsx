import { PenTool, Layout, Code2, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { ScreenshotFrame } from "@/components/projects/screenshot-frame";

const designSteps = [
  {
    step: "01",
    title: "Understand",
    description: "Requirements, user needs, and project objectives.",
    icon: Layout,
  },
  {
    step: "02",
    title: "Design",
    description: "Wireframes, visual hierarchy, and Figma prototypes.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Develop",
    description: "Responsive interfaces, reusable components, and frontend implementation.",
    icon: Code2,
  },
];

export function FigmaSection() {
  return (
    <section id="design" className="border-b border-[#E4E5DB] bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            UI/UX &amp; Figma Exploration
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
              Designing Beyond Development.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#68736B]">
              Alongside frontend engineering, I have foundational Figma skills and have
              worked on a Figma design project—continuously growing my UI/UX capabilities.
            </p>
          </div>
        </FadeIn>

        {/* Large Showcase Card */}
        <FadeIn delay={0.08}>
          <div className="mt-10 rounded-2xl border border-[#E4E5DB] bg-[#FFFEFA] p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E4E5DB] pb-6 md:flex-row md:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#E8EFE8] px-3 py-1 font-mono text-[11px] font-medium text-[#174C3C]">
                  Developing Design Capability
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold text-[#202923]">
                  From Design Thinking to Functional Interfaces.
                </h3>
              </div>
              <p className="max-w-sm text-sm text-[#68736B]">
                Structured design-to-development workflow connecting early wireframes with
                clean, responsive React components.
              </p>
            </div>

            {/* 3-Step Visual Workflow */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {designSteps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="relative rounded-xl border border-[#E4E5DB] bg-[#F7F5EF] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#174C3C]">
                        STEP {item.step}
                      </span>
                      <div className="flex size-8 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#174C3C]">
                        <Icon className="size-4" />
                      </div>
                    </div>
                    <h4 className="mt-4 font-heading text-lg font-semibold text-[#202923]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#68736B]">
                      {item.description}
                    </p>
                    {idx < designSteps.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-3 hidden size-4 text-[#929B91] md:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Figma Preview Placeholders + Design System Tokens */}
            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                <ScreenshotFrame
                  alt="Figma project preview placeholder"
                  placeholderLabel="Replace with Figma project UI screen"
                  caption="Figma Project Preview & UI Screens"
                />
                <ScreenshotFrame
                  alt="Figma wireframe and responsive concept placeholder"
                  placeholderLabel="Replace with Figma wireframe & responsive concept"
                  caption="Wireframe & Responsive Layout Exploration"
                />
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E4E5DB] bg-[#F0EEE5]/70 p-5 lg:col-span-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                    Component &amp; Token Explorations
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#68736B]">
                    Typography hierarchy, color palettes, spacing rhythm, and responsive
                    component states explored before writing code.
                  </p>

                  {/* Visual Color & Type Sample */}
                  <div className="mt-4 space-y-3">
                    <div>
                      <span className="font-mono text-[10px] text-[#929B91]">
                        COLOR SYSTEM
                      </span>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span
                          className="size-7 rounded-md border border-[#E4E5DB] bg-[#F7F5EF]"
                          title="Creme #F7F5EF"
                        />
                        <span
                          className="size-7 rounded-md border border-[#E4E5DB] bg-[#FFFEFA]"
                          title="Surface #FFFEFA"
                        />
                        <span
                          className="size-7 rounded-md bg-[#174C3C]"
                          title="Forest #174C3C"
                        />
                        <span
                          className="size-7 rounded-md bg-[#286B53]"
                          title="Secondary Forest #286B53"
                        />
                        <span
                          className="size-7 rounded-md bg-[#C5D5C5]"
                          title="Accent #C5D5C5"
                        />
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#E4E5DB] bg-[#FFFEFA] p-3">
                      <span className="font-mono text-[10px] text-[#929B91]">
                        TYPOGRAPHY SCALE
                      </span>
                      <p className="mt-1 font-heading text-base font-bold text-[#202923]">
                        Sora Display
                      </p>
                      <p className="text-xs text-[#68736B]">Inter Body Copy</p>
                      <p className="font-mono text-[11px] text-[#174C3C]">
                        JetBrains Mono Label
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 border-t border-[#E4E5DB] pt-3 font-mono text-[11px] text-[#929B91]">
                  Placeholder frames reserved for upcoming Figma design uploads.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
