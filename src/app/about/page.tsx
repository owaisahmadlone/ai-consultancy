import type { Metadata } from "next";
import { Target, Lightbulb, Handshake, Ruler } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} - a B2B AI studio helping small and medium teams adopt AI that delivers real results.`,
};

const values = [
  {
    icon: Ruler,
    title: "Pragmatism first",
    body: "We optimize for outcomes, not hype. If a simple automation beats a fancy model, that's what we ship.",
  },
  {
    icon: Lightbulb,
    title: "Teach as we build",
    body: "We leave your team more capable than we found it, with documentation and knowledge transfer baked in.",
  },
  {
    icon: Handshake,
    title: "Honest scoping",
    body: "We'll tell you when AI isn't the answer. Trust is worth more than any single project.",
  },
  {
    icon: Target,
    title: "Measurable impact",
    body: "Every project ties back to a metric you care about - time saved, cost cut, or revenue gained.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We make advanced AI feel within reach"
        description={`${siteConfig.name} exists to give small and medium teams the same AI leverage that big companies have - without the big-company budget or complexity.`}
      />

      <Section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-muted">
          <Reveal>
            <p>
              Most businesses don&apos;t need a research lab. They need a few
              well-chosen AI features that quietly remove friction from the work
              they already do. That gap - between what AI can do and what
              everyday teams can actually use - is exactly what we close.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              We&apos;re a small, senior team of engineers who care about
              shipping. We move fast, scope honestly, and hand over everything we
              build. No lock-in, no jargon, no endless retainers - just AI that
              earns its keep.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border bg-surface/30">
        <SectionHeader
          eyebrow="What we value"
          title="The principles behind every project"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-brand ring-1 ring-border">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
