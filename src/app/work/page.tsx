import type { Metadata } from "next";
import { TrendingUp } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";
import { useCases } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Illustrative examples of AI workflows, trained models, and assistants we build for small and medium teams.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Real problems, practical AI"
        description="A few illustrative examples of the work we do. These are representative scenarios - your project will be tailored to your business."
      />

      <Section className="py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {useCases.map((uc, i) => (
            <Reveal key={uc.title} delay={i * 0.05}>
              <Card hover className="flex h-full flex-col">
                <Badge>{uc.industry}</Badge>
                <h2 className="mt-4 text-lg font-semibold text-foreground">
                  {uc.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-medium text-foreground/80">
                    Problem:{" "}
                  </span>
                  {uc.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <span className="font-medium text-foreground/80">
                    Solution:{" "}
                  </span>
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

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted">
          Note: these are illustrative scenarios that represent the type and
          scale of work we take on, not named client engagements.
        </p>
      </Section>

      <CTA />
    </>
  );
}
