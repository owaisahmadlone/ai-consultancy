import type { Metadata } from "next";
import { Clock, MessageSquareText, ShieldCheck, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { IntakeForm } from "@/components/intake/IntakeForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Request a Project",
  description:
    "Tell us about the process or problem you want to improve with AI. We'll reply with an honest take and a suggested first step.",
};

const perks = [
  {
    icon: Clock,
    title: "Fast reply",
    body: "We get back to you within two business days, usually sooner.",
  },
  {
    icon: MessageSquareText,
    title: "Honest take",
    body: "We'll tell you the smartest first step - even if it's small.",
  },
  {
    icon: ShieldCheck,
    title: "No pressure",
    body: "It's a conversation, not a contract. Your details stay private.",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] glow-radial opacity-70" />
      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <Badge>Request a project</Badge>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">useful</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Share a bit about what you&apos;re trying to do. The more context
              you give, the more specific our first reply can be.
            </p>

            <ul className="mt-8 space-y-5">
              {perks.map((perk) => (
                <li key={perk.title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-brand ring-1 ring-border">
                    <perk.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {perk.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {perk.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
              <Mail className="h-5 w-5 text-brand" />
              <div className="text-sm">
                <p className="text-muted">Prefer email?</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <IntakeForm />
        </div>
      </Container>
    </section>
  );
}
