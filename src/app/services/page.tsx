import type { Metadata } from "next";
import { Check, Package } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";
import { services } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI workflow automation, custom small language model training, RAG assistants, data integration, and AI strategy for small and medium teams.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="The right AI, built for the job"
        description="Every engagement is scoped to your problem. Here is the full range of what we design, build, and ship."
      />

      <Section className="py-16 sm:py-20">
        <div className="space-y-6">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.03}>
              <article
                id={service.id}
                className="scroll-mt-24 rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-9"
              >
                <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-surface-2 text-brand ring-1 ring-border">
                        <Icon name={service.icon} className="h-7 w-7" />
                      </span>
                      <div>
                        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                          {service.title}
                        </h2>
                        <p className="mt-1 text-sm text-brand">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-foreground/70">
                      Outcomes
                    </h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {service.outcomes.map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-border bg-surface-2 p-6">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Package className="h-4 w-4 text-brand" />
                      What you get
                    </div>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-3 text-sm text-muted"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
