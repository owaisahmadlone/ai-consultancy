import { Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/siteConfig";

export function Process() {
  return (
    <Section id="process" className="border-y border-border bg-surface/30">
      <SectionHeader
        eyebrow="How we work"
        title="A clear path from idea to impact"
        description="No six-month black boxes. We move in small, visible steps so you see value early and stay in control the whole way."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <Reveal key={step.number} delay={i * 0.05}>
            <div className="relative h-full rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <span className="text-sm font-mono font-semibold text-brand">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
              <ul className="mt-4 space-y-2">
                {step.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
