import { workflowSteps } from "@/data/education";
import { FadeIn } from "@/components/animations/fade-in";

export function WorkflowSection() {
  return (
    <section id="workflow" className="border-b border-[#E4E5DB] bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#174C3C]">
            Development Workflow
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
              How I Turn Ideas Into Working Products.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#68736B]">
              A structured six-step process that keeps communication transparent and
              delivery predictable from kickoff to production.
            </p>
          </div>
        </FadeIn>

        {/* Horizontal Timeline on Desktop, Vertical on Mobile */}
        <FadeIn delay={0.1}>
          <div className="relative mt-12">
            {/* Desktop connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 hidden h-px bg-[#C5D5C5] lg:block"
            />

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
              {workflowSteps.map((step) => (
                <li
                  key={step.stepNumber}
                  className="relative flex flex-col rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] p-5 lg:mt-12"
                >
                  <div className="mb-3 flex items-center justify-between lg:absolute lg:-top-12 lg:left-4 lg:mb-0">
                    <span className="inline-flex size-10 items-center justify-center rounded-full border-2 border-[#174C3C] bg-[#FFFEFA] font-mono text-xs font-bold text-[#174C3C] shadow-2xs">
                      {step.stepNumber}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#202923]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#68736B]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
