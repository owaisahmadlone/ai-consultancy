import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig, navItems, services } from "@/lib/siteConfig";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2z" />
    </svg>
  );
}

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface/40">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {siteConfig.tagline} We help small and medium teams ship AI that
              actually moves the needle.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-brand/50 hover:text-foreground"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.github}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-brand/50 hover:text-foreground"
                aria-label="GitHub"
              >
                <GithubGlyph className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-brand/50 hover:text-foreground"
                aria-label="LinkedIn"
              >
                <LinkedinGlyph className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.x}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-brand/50 hover:text-foreground"
                aria-label="X"
              >
                <XGlyph className="h-4 w-4" />
              </a>
            </div>
          </div>

          <FooterCol title="Company">
            {navItems.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterCol>

          <FooterCol title="Services">
            {services.map((s) => (
              <FooterLink key={s.id} href={`/services#${s.id}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Get started">
            <FooterLink href="/contact">Request a project</FooterLink>
            <FooterLink href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </FooterLink>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Built with care for teams shipping real AI.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("mailto:") || href.startsWith("http");
  return (
    <li>
      {isExternal ? (
        <a
          href={href}
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          {children}
        </a>
      ) : (
        <Link
          href={href}
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          {children}
        </Link>
      )}
    </li>
  );
}
