/**
 * Single source of truth for branding and site content.
 * Change copy, services, contact details, and navigation here.
 */

export const siteConfig = {
  name: "Synaptiq",
  legalName: "Synaptiq AI Studio",
  tagline: "Practical AI for growing businesses.",
  description:
    "Synaptiq is a B2B AI studio that designs AI workflows, trains small language models for niche tasks, and ships production-ready assistants for small and medium teams.",
  url: "https://synaptiq.example.com",
  email: "hello@synaptiq.ai",
  calendlyUrl: "#",
  social: {
    github: "#",
    linkedin: "#",
    x: "#",
  },
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export type ServiceId =
  | "workflow-automation"
  | "slm-training"
  | "rag-assistants"
  | "data-integration"
  | "ai-strategy";

export type Service = {
  id: ServiceId;
  icon: string; // lucide-react icon name
  title: string;
  tagline: string;
  description: string;
  outcomes: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "workflow-automation",
    icon: "Workflow",
    title: "AI Workflow Automation",
    tagline: "Put AI to work inside the processes you already run.",
    description:
      "We map a business process end to end, then weave AI into the steps where it removes the most friction - triage, drafting, classification, routing, summarization, and follow-ups.",
    outcomes: [
      "Cut manual handling time on repetitive tasks",
      "Fewer errors and more consistent output",
      "Free your team for higher-value work",
    ],
    deliverables: [
      "Process audit & automation map",
      "Connected automations across your tools",
      "Human-in-the-loop checkpoints & guardrails",
    ],
  },
  {
    id: "slm-training",
    icon: "BrainCircuit",
    title: "Custom SLM Training",
    tagline: "Small language models tuned for one job, done well.",
    description:
      "Big models are overkill (and overpriced) for narrow tasks. We fine-tune compact, fast, affordable models on your data so a single niche step in your pipeline runs reliably and cheaply.",
    outcomes: [
      "Lower inference cost vs. frontier models",
      "Faster, predictable latency",
      "Domain accuracy on your specific task",
    ],
    deliverables: [
      "Dataset curation & labeling strategy",
      "Fine-tuned, evaluated model",
      "Deployment endpoint & monitoring",
    ],
  },
  {
    id: "rag-assistants",
    icon: "MessagesSquare",
    title: "RAG & AI Assistants",
    tagline: "Assistants grounded in your own knowledge.",
    description:
      "Chatbots and copilots that answer from your documents, policies, and data - with citations - so customers and staff get accurate answers instead of confident guesses.",
    outcomes: [
      "Answers grounded in your real content",
      "Reduced support load",
      "Source citations you can trust",
    ],
    deliverables: [
      "Document ingestion & vector store",
      "Retrieval pipeline with citations",
      "Embeddable chat widget or internal copilot",
    ],
  },
  {
    id: "data-integration",
    icon: "Database",
    title: "Data & Integration Plumbing",
    tagline: "The unglamorous foundation that makes AI work.",
    description:
      "AI is only as good as the data it can reach. We connect your sources, clean and structure the data, and stand up the pipelines and vector stores your AI features depend on.",
    outcomes: [
      "Clean, AI-ready data",
      "Reliable, repeatable pipelines",
      "Connected systems & APIs",
    ],
    deliverables: [
      "Source connectors & ETL jobs",
      "Vector store & embedding pipeline",
      "API layer for your AI features",
    ],
  },
  {
    id: "ai-strategy",
    icon: "Compass",
    title: "AI Strategy & Advisory",
    tagline: "Know what to build before you build it.",
    description:
      "For teams new to AI, we run feasibility assessments and build a pragmatic roadmap - what's worth doing, what isn't, and the fastest path to a first win.",
    outcomes: [
      "A clear, prioritized roadmap",
      "Realistic cost & risk picture",
      "A de-risked first project",
    ],
    deliverables: [
      "Opportunity audit & feasibility report",
      "Prioritized roadmap with estimates",
      "Architecture recommendation",
    ],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  bullets: string[];
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn your business, the process we're improving, and what success looks like. No jargon, no assumptions.",
    bullets: ["Goals & constraints workshop", "Data & systems review", "Success metrics defined"],
  },
  {
    number: "02",
    title: "Prototype",
    description:
      "We build a focused proof of concept fast, so you can see real results before committing to a full build.",
    bullets: ["Working prototype in days", "Evaluated against your data", "Go / no-go decision"],
  },
  {
    number: "03",
    title: "Build",
    description:
      "We harden the prototype into something production-ready - reliable, monitored, and integrated with your tools.",
    bullets: ["Production engineering", "Guardrails & evaluation", "Integration with your stack"],
  },
  {
    number: "04",
    title: "Deploy & Support",
    description:
      "We ship it, watch it in the real world, and keep improving. You're never left holding a black box.",
    bullets: ["Smooth rollout", "Monitoring & iteration", "Knowledge transfer to your team"],
  },
];

export type UseCase = {
  industry: string;
  title: string;
  problem: string;
  solution: string;
  results: string[];
  serviceId: ServiceId;
};

export const useCases: UseCase[] = [
  {
    industry: "E-commerce",
    title: "Support inbox that answers itself",
    problem:
      "A 6-person team was drowning in repetitive order and returns questions, with replies taking hours.",
    solution:
      "A RAG assistant trained on policies and order data drafts grounded replies for agents to approve.",
    results: ["~70% of tickets auto-drafted", "First-response time minutes, not hours", "No new headcount"],
    serviceId: "rag-assistants",
  },
  {
    industry: "Professional Services",
    title: "Proposals drafted in minutes",
    problem:
      "Consultants spent hours hand-assembling proposals from past projects and scattered docs.",
    solution:
      "An automated workflow pulls relevant past work and drafts a tailored proposal for review.",
    results: ["Draft time cut by 80%", "More consistent quality", "More proposals sent per week"],
    serviceId: "workflow-automation",
  },
  {
    industry: "Logistics",
    title: "A tiny model that classifies every shipment",
    problem:
      "Calling a frontier model on every shipment note was slow and expensive at scale.",
    solution:
      "A fine-tuned small language model classifies notes accurately at a fraction of the cost.",
    results: ["~90% cheaper per call", "Sub-second latency", "Accuracy on par with the big model"],
    serviceId: "slm-training",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do I need a big budget or a data team to work with you?",
    answer:
      "No. We specialize in small and medium teams. We start with a focused, affordable prototype so you can see value before investing in a full build, and we handle the data plumbing for you.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A prototype usually takes days to a couple of weeks. A production build typically lands in 4-8 weeks depending on scope and integrations.",
  },
  {
    question: "Will my data be safe?",
    answer:
      "Yes. We design around your privacy requirements, prefer approaches that keep data in your control, and can run models in environments you own where needed.",
  },
  {
    question: "Why small language models instead of just using GPT-style APIs?",
    answer:
      "For narrow, repetitive tasks, a fine-tuned small model is often dramatically cheaper and faster while matching accuracy. We use the right tool per task - sometimes that's an API, sometimes a custom SLM.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We monitor real-world performance, iterate, and transfer knowledge to your team. You're never stuck with a black box you can't maintain.",
  },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "2-3x", label: "faster delivery vs. building in-house" },
  { value: "90%", label: "lower inference cost with tuned SLMs" },
  { value: "Days", label: "to a working prototype" },
  { value: "100%", label: "of code & models handed to you" },
];
