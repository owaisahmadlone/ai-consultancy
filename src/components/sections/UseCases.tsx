import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { TrendingUp } from "lucide-react";
import { useCases } from "@/lib/siteConfig";

export function UseCases() {
  return (
    <Section id="work">
      <SectionHeader
        eyebrow="Use cases"
        title="What this looks like in practice"
        description="Illustrative examples of the kind of work we do. Yours will be tailored to your business."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {useCases.map((uc, i) => (
          <Reveal key={uc.title} delay={i * 0.05}>
            <Card hover className="flex h-full flex-col">
              <Badge>{uc.industry}</Badge>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {uc.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <span className="font-medium text-foreground/80">Problem: </span>
                {uc.problem}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="font-medium text-foreground/80">Solution: </span>
                {uc.solution}
              </p>
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {uc.results.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-2 text-sm font-medium text-foreground"
                  >
                    <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {r}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
