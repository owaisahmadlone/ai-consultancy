import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";
import { processSteps } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Our four-step engagement model: Discover, Prototype, Build, and Deploy & Support. Small, visible steps from idea to production AI.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="From idea to production, in clear steps"
        description="We keep momentum high and surprises low. Here is exactly how an engagement unfolds."
      />

      <Section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <ol className="relative space-y-10 border-l border-border pl-8">
            {processSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.05}>
                <li className="relative">
                  <span className="absolute -left-[42px] grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-xs font-mono font-semibold text-brand">
                    {step.number}
                  </span>
                  <h2 className="text-xl font-semibold text-foreground">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {step.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {step.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-muted"
                      >
                        <Check className="h-4 w-4 shrink-0 text-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <CTA />
    </>
  );
}
