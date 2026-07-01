"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import {
  intakeSchema,
  intakeDefaults,
  stepFields,
  serviceOptions,
  dataAvailabilityOptions,
  projectTypeOptions,
  budgetOptions,
  timelineOptions,
  labelFor,
  type IntakeFormValues,
} from "@/lib/validation";
import { submitProjectRequest } from "@/lib/supabaseClient";
import {
  FieldShell,
  TextInput,
  TextArea,
  SelectableCard,
} from "./fields";
import { siteConfig } from "@/lib/siteConfig";

const STEP_TITLES = [
  "What do you need?",
  "Tell us about the project",
  "Scope & budget",
  "About you",
  "Review & submit",
];

export function IntakeForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle",
  );
  const [persisted, setPersisted] = useState(true);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<IntakeFormValues>({
    resolver: zodResolver(intakeSchema),
    defaultValues: intakeDefaults,
    mode: "onTouched",
  });

  const totalSteps = STEP_TITLES.length;
  const isReview = step === totalSteps - 1;

  async function next() {
    const fields = stepFields[step];
    const valid = fields ? await trigger(fields) : true;
    if (valid) setStep((s) => Math.min(s + 1, totalSteps - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function onSubmit(values: IntakeFormValues) {
    setStatus("submitting");
    setServerError(null);
    const result = await submitProjectRequest(values);
    if (result.ok) {
      setPersisted(result.persisted);
      setStatus("done");
    } else {
      setServerError(result.error);
      setStatus("error");
    }
  }

  const services = watch("services");

  function toggleService(value: string) {
    const current = getValues("services");
    const nextVal = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue("services", nextVal, { shouldValidate: true });
  }

  if (status === "done") {
    return <SuccessState persisted={persisted} />;
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-8">
      <ProgressBar step={step} total={totalSteps} title={STEP_TITLES[step]} />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
          >
            {step === 0 ? (
              <FieldShell
                label="Which areas are you interested in?"
                hint="Select all that apply. Not sure? Pick the last option."
                error={errors.services?.message}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {serviceOptions.map((opt) => (
                    <SelectableCard
                      key={opt.value}
                      multiple
                      label={opt.label}
                      selected={services.includes(opt.value)}
                      onClick={() => toggleService(opt.value)}
                    />
                  ))}
                </div>
              </FieldShell>
            ) : null}

            {step === 1 ? (
              <div className="space-y-6">
                <FieldShell
                  label="What are you trying to build or improve?"
                  htmlFor="description"
                  hint="A few sentences is perfect. What's the process or problem?"
                  error={errors.description?.message}
                >
                  <TextArea
                    id="description"
                    placeholder="e.g. Our support team manually answers the same product questions all day. We'd love an assistant that drafts accurate replies from our help docs."
                    {...register("description")}
                  />
                </FieldShell>

                <FieldShell
                  label="What's the main outcome you want?"
                  htmlFor="goal"
                  error={errors.goal?.message}
                >
                  <TextInput
                    id="goal"
                    placeholder="e.g. Cut first-response time from hours to minutes"
                    {...register("goal")}
                  />
                </FieldShell>

                <FieldShell
                  label="Current tools / tech stack"
                  htmlFor="currentStack"
                  optional
                  hint="Anything relevant: CRMs, databases, platforms, languages."
                  error={errors.currentStack?.message}
                >
                  <TextInput
                    id="currentStack"
                    placeholder="e.g. Zendesk, Postgres, a Notion knowledge base"
                    {...register("currentStack")}
                  />
                </FieldShell>

                <FieldShell
                  label="How's your data situation?"
                  error={errors.dataAvailability?.message}
                >
                  <RadioCards
                    options={dataAvailabilityOptions}
                    value={watch("dataAvailability")}
                    onChange={(v) =>
                      setValue(
                        "dataAvailability",
                        v as IntakeFormValues["dataAvailability"],
                        { shouldValidate: true },
                      )
                    }
                  />
                </FieldShell>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-6">
                <FieldShell
                  label="What kind of engagement is this?"
                  error={errors.projectType?.message}
                >
                  <RadioCards
                    options={projectTypeOptions}
                    value={watch("projectType")}
                    onChange={(v) =>
                      setValue(
                        "projectType",
                        v as IntakeFormValues["projectType"],
                        { shouldValidate: true },
                      )
                    }
                  />
                </FieldShell>

                <FieldShell
                  label="Rough budget range"
                  hint="A ballpark helps us suggest the right approach. No commitment."
                  error={errors.budget?.message}
                >
                  <RadioCards
                    options={budgetOptions}
                    value={watch("budget")}
                    onChange={(v) =>
                      setValue("budget", v as IntakeFormValues["budget"], {
                        shouldValidate: true,
                      })
                    }
                  />
                </FieldShell>

                <FieldShell
                  label="Desired timeline"
                  error={errors.timeline?.message}
                >
                  <RadioCards
                    options={timelineOptions}
                    value={watch("timeline")}
                    onChange={(v) =>
                      setValue("timeline", v as IntakeFormValues["timeline"], {
                        shouldValidate: true,
                      })
                    }
                  />
                </FieldShell>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <FieldShell
                    label="Your name"
                    htmlFor="name"
                    error={errors.name?.message}
                  >
                    <TextInput
                      id="name"
                      placeholder="Jane Doe"
                      autoComplete="name"
                      {...register("name")}
                    />
                  </FieldShell>

                  <FieldShell
                    label="Work email"
                    htmlFor="email"
                    error={errors.email?.message}
                  >
                    <TextInput
                      id="email"
                      type="email"
                      placeholder="jane@company.com"
                      autoComplete="email"
                      {...register("email")}
                    />
                  </FieldShell>

                  <FieldShell
                    label="Company"
                    htmlFor="company"
                    optional
                    error={errors.company?.message}
                  >
                    <TextInput
                      id="company"
                      placeholder="Company name"
                      autoComplete="organization"
                      {...register("company")}
                    />
                  </FieldShell>

                  <FieldShell
                    label="Your role"
                    htmlFor="role"
                    optional
                    error={errors.role?.message}
                  >
                    <TextInput
                      id="role"
                      placeholder="e.g. Founder, Ops Lead"
                      {...register("role")}
                    />
                  </FieldShell>
                </div>

                <FieldShell
                  label="Website or relevant link"
                  htmlFor="website"
                  optional
                  error={errors.website?.message}
                >
                  <TextInput
                    id="website"
                    placeholder="https://company.com"
                    {...register("website")}
                  />
                </FieldShell>
              </div>
            ) : null}

            {isReview ? (
              <ReviewStep values={watch()} onEdit={setStep} />
            ) : null}
          </motion.div>
        </AnimatePresence>

        {serverError ? (
          <p className="mt-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {serverError}
          </p>
        ) : null}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={back}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          ) : (
            <span />
          )}

          {isReview ? (
            <Button type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Submit request
                  <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          ) : (
            <Button type="button" onClick={next}>
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        Prefer email? Reach us at{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-foreground underline-offset-4 hover:underline"
        >
          {siteConfig.email}
        </a>
        .
      </p>
    </div>
  );
}

function ProgressBar({
  step,
  total,
  title,
}: {
  step: number;
  total: number;
  title: string;
}) {
  const pct = ((step + 1) / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-foreground">{title}</span>
        <span className="text-muted">
          Step {step + 1} of {total}
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand via-brand-2 to-accent"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function RadioCards({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <SelectableCard
          key={opt.value}
          label={opt.label}
          selected={value === opt.value}
          onClick={() => onChange(opt.value)}
        />
      ))}
    </div>
  );
}

function ReviewStep({
  values,
  onEdit,
}: {
  values: IntakeFormValues;
  onEdit: (step: number) => void;
}) {
  const rows: { label: string; value: string; step: number }[] = [
    {
      label: "Areas of interest",
      value:
        values.services.map((s) => labelFor(serviceOptions, s)).join(", ") ||
        "-",
      step: 0,
    },
    { label: "Project description", value: values.description || "-", step: 1 },
    { label: "Main outcome", value: values.goal || "-", step: 1 },
    { label: "Current stack", value: values.currentStack || "-", step: 1 },
    {
      label: "Data situation",
      value: labelFor(dataAvailabilityOptions, values.dataAvailability),
      step: 1,
    },
    {
      label: "Engagement type",
      value: labelFor(projectTypeOptions, values.projectType),
      step: 2,
    },
    { label: "Budget", value: labelFor(budgetOptions, values.budget), step: 2 },
    {
      label: "Timeline",
      value: labelFor(timelineOptions, values.timeline),
      step: 2,
    },
    { label: "Name", value: values.name || "-", step: 3 },
    { label: "Email", value: values.email || "-", step: 3 },
    { label: "Company", value: values.company || "-", step: 3 },
    { label: "Role", value: values.role || "-", step: 3 },
    { label: "Website", value: values.website || "-", step: 3 },
  ];

  return (
    <div>
      <p className="text-sm text-muted">
        Quick check before you send. Tap any row to edit.
      </p>
      <dl className="mt-4 divide-y divide-border rounded-xl border border-border">
        {rows.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={() => onEdit(row.step)}
            className="flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-surface-2"
          >
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted">
                {row.label}
              </dt>
              <dd className="mt-0.5 text-sm text-foreground">{row.value}</dd>
            </div>
            <span className="mt-0.5 shrink-0 text-xs font-medium text-brand">
              Edit
            </span>
          </button>
        ))}
      </dl>
    </div>
  );
}

function SuccessState({ persisted }: { persisted: boolean }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-surface p-8 text-center sm:p-12">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand/15 text-brand"
      >
        <CheckCircle2 className="h-8 w-8" />
      </motion.div>
      <h2 className="mt-6 text-2xl font-bold text-foreground">
        Request received - thank you!
      </h2>
      <p className="mx-auto mt-3 max-w-md text-muted">
        We&apos;ll review what you sent and reply with an honest take and a
        suggested first step, usually within two business days.
      </p>

      {!persisted ? (
        <p className="mx-auto mt-5 max-w-md rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          Demo mode: Supabase isn&apos;t configured yet, so this request
          wasn&apos;t saved. Add your Supabase keys to persist submissions.
        </p>
      ) : null}

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          See example work
        </ButtonLink>
      </div>
    </div>
  );
}
