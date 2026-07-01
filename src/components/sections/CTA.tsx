import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/siteConfig";

export function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)*1.5)] border border-border bg-surface px-6 py-16 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-0 glow-radial opacity-80" />
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Have a process that&apos;s begging for AI?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Tell us what you&apos;re trying to improve. We&apos;ll reply with
                an honest take and a suggested first step - usually within two
                business days.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  Request a project
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${siteConfig.email}`}
                  size="lg"
                  variant="secondary"
                >
                  Email us directly
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
