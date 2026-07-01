import { Gauge, ShieldCheck, Boxes, HandCoins } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    icon: Gauge,
    title: "Speed over ceremony",
    body: "We get to a working prototype in days, not quarters. You see real output before committing to a full build.",
  },
  {
    icon: HandCoins,
    title: "Right-sized, not over-sold",
    body: "We use the cheapest tool that does the job - often a small tuned model instead of an expensive frontier API.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first by design",
    body: "Your data stays in your control. We can run models in environments you own when that matters.",
  },
  {
    icon: Boxes,
    title: "You own everything",
    body: "Code, models, and documentation are handed to your team. No lock-in, no black boxes.",
  },
];

export function WhyUs() {
  return (
    <Section id="why-us" className="border-y border-border bg-surface/30">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Reveal>
          <SectionHeader
            align="left"
            eyebrow="Why teams choose us"
            title="A studio that behaves like part of your team"
            description="We're engineers first. That means honest scoping, real working software, and a clean handover - not a dependency on us forever."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05}>
              <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-brand ring-1 ring-border">
                  <r.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
