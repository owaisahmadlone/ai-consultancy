import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/siteConfig";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] glow-radial" />

      <Container className="relative pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="mx-auto">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              AI that ships, not slideware
            </Badge>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Build <span className="text-gradient">real AI</span> into your
              business - without the guesswork
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              We design AI workflows, train small language models for niche
              tasks, and ship production-ready assistants for small and medium
              teams. Practical, affordable, and fully handed over to you.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Request a project
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Explore services
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-border bg-border sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface p-5 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1.5 text-xs leading-snug text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
