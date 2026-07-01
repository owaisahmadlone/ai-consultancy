# Synaptiq - AI Consultancy Website

Marketing website and lead-intake platform for an AI consultancy that builds AI
workflows, trains small language models (SLMs) for niche tasks, and ships
production-ready AI assistants for small and medium teams.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, with a
**Supabase**-backed project request form and a deliberately minimal backend.

## Features

- Modern, responsive, dark "AI-native" marketing site
- Pages: Home, Services, Process, Work, About, and a Request-a-Project page
- Smart multi-step intake wizard (react-hook-form + zod) with progress bar,
  per-step validation, review step, and animated success state
- Submissions write directly to Supabase via an insert-only RLS policy - no
  custom server required
- Graceful demo mode: the form works fully even before Supabase is configured
- All branding and content centralized in [`src/lib/siteConfig.ts`](src/lib/siteConfig.ts)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Configure Supabase (optional but recommended)

The site runs without Supabase - the intake form shows a success state and logs
the payload in development. To actually persist leads:

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run [`supabase/schema.sql`](supabase/schema.sql) to create
   the `project_requests` table and its insert-only Row Level Security policy.
3. Copy `.env.example` to `.env.local` and fill in your project URL and
   anon key (Project Settings -> API):

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

4. Restart the dev server. Submissions now insert into `project_requests`.
   Read them from the Supabase dashboard (the anon key can only insert, not
   read, by design).

## Project structure

```
src/
  app/                 Routes (App Router): /, /services, /process, /work, /about, /contact
  components/
    layout/            Header, Footer, Logo
    sections/          Reusable page sections (Hero, Services, Process, ...)
    ui/                Primitives (Button, Card, Section, Container, Badge, ...)
    intake/            Multi-step Request-a-Project form
  lib/
    siteConfig.ts      Brand, navigation, services, copy (edit content here)
    validation.ts      Zod schema + option lists for the intake form
    supabaseClient.ts  Supabase client + submitProjectRequest (graceful no-op)
    utils.ts           Small helpers
supabase/
  schema.sql           Table + RLS policy for project_requests
```

## Customizing

- **Branding & copy:** edit [`src/lib/siteConfig.ts`](src/lib/siteConfig.ts)
  (name, tagline, email, services, process steps, FAQs, use cases, stats).
- **Form fields:** edit [`src/lib/validation.ts`](src/lib/validation.ts) and the
  matching steps in [`src/components/intake/IntakeForm.tsx`](src/components/intake/IntakeForm.tsx).
- **Theme:** color tokens live at the top of
  [`src/app/globals.css`](src/app/globals.css).

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run start` - run the production build
- `npm run lint` - lint

## Roadmap (Phase 2 ideas)

- Client login/dashboard portal to track request status (Supabase Auth)
- Admin view + email notifications on new submissions
- Blog / case studies CMS
