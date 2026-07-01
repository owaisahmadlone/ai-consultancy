import { z } from "zod";

export const serviceOptions = [
  { value: "workflow-automation", label: "AI Workflow Automation" },
  { value: "slm-training", label: "Custom SLM Training" },
  { value: "rag-assistants", label: "RAG & AI Assistants" },
  { value: "data-integration", label: "Data & Integration" },
  { value: "ai-strategy", label: "AI Strategy & Advisory" },
  { value: "not-sure", label: "Not sure yet / Something else" },
] as const;

export const dataAvailabilityOptions = [
  { value: "ready", label: "We have clean, organized data ready" },
  { value: "messy", label: "We have data, but it's messy or scattered" },
  { value: "little", label: "We have very little data right now" },
  { value: "unsure", label: "Not sure what data we have" },
] as const;

export const projectTypeOptions = [
  { value: "new-build", label: "Build something new" },
  { value: "improve", label: "Improve / extend something we have" },
  { value: "advisory", label: "Advice & strategy only" },
] as const;

export const budgetOptions = [
  { value: "under-5k", label: "Under $5k" },
  { value: "5k-15k", label: "$5k - $15k" },
  { value: "15k-50k", label: "$15k - $50k" },
  { value: "50k-plus", label: "$50k+" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "1 - 3 months" },
  { value: "3-plus-months", label: "3+ months" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const intakeSchema = z.object({
  // Step 1
  services: z
    .array(z.string())
    .min(1, "Pick at least one area you're interested in"),
  // Step 2
  description: z
    .string()
    .min(20, "Please share a little more (at least 20 characters)")
    .max(2000, "That's a bit long - please keep it under 2000 characters"),
  goal: z
    .string()
    .min(5, "Tell us the main outcome you're after")
    .max(500),
  currentStack: z.string().max(500).optional().or(z.literal("")),
  dataAvailability: z.enum(
    dataAvailabilityOptions.map((o) => o.value) as [string, ...string[]],
    { message: "Please select one" },
  ),
  // Step 3
  projectType: z.enum(
    projectTypeOptions.map((o) => o.value) as [string, ...string[]],
    { message: "Please select a project type" },
  ),
  budget: z.enum(budgetOptions.map((o) => o.value) as [string, ...string[]], {
    message: "Please select a budget range",
  }),
  timeline: z.enum(
    timelineOptions.map((o) => o.value) as [string, ...string[]],
    { message: "Please select a timeline" },
  ),
  // Step 4
  name: z.string().min(2, "Please enter your name").max(120),
  email: z.string().email("Please enter a valid email"),
  company: z.string().max(160).optional().or(z.literal("")),
  role: z.string().max(120).optional().or(z.literal("")),
  website: z
    .string()
    .url("Please enter a valid URL (including https://)")
    .optional()
    .or(z.literal("")),
});

export type IntakeFormValues = z.infer<typeof intakeSchema>;

export const intakeDefaults: IntakeFormValues = {
  services: [],
  description: "",
  goal: "",
  currentStack: "",
  dataAvailability: "" as IntakeFormValues["dataAvailability"],
  projectType: "" as IntakeFormValues["projectType"],
  budget: "" as IntakeFormValues["budget"],
  timeline: "" as IntakeFormValues["timeline"],
  name: "",
  email: "",
  company: "",
  role: "",
  website: "",
};

// Fields validated at each wizard step (used for step-by-step validation).
export const stepFields: (keyof IntakeFormValues)[][] = [
  ["services"],
  ["description", "goal", "currentStack", "dataAvailability"],
  ["projectType", "budget", "timeline"],
  ["name", "email", "company", "role", "website"],
];

export function labelFor(
  options: ReadonlyArray<{ value: string; label: string }>,
  value: string,
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
