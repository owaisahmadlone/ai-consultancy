import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/siteConfig";

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="What we do"
        title="AI services, end to end"
        description="From a single automated step to a fully trained model in your pipeline - we pick the right tool for the job and ship it."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.05}>
            <Link href={`/services#${service.id}`} className="block h-full">
              <Card hover className="group flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-brand ring-1 ring-border">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.tagline}
                </p>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
