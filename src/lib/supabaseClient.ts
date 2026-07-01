import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { IntakeFormValues } from "./validation";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;
if (isSupabaseConfigured) {
  client = createClient(url as string, anonKey as string);
}

export type SubmitResult =
  | { ok: true; persisted: boolean }
  | { ok: false; error: string };

/**
 * Inserts a project request into Supabase.
 *
 * If Supabase env vars are not configured, this no-ops gracefully: it logs the
 * payload and reports success with `persisted: false`, so the form is fully
 * usable before a database is provisioned.
 */
export async function submitProjectRequest(
  values: IntakeFormValues,
): Promise<SubmitResult> {
  const payload = {
    services: values.services,
    description: values.description,
    goal: values.goal,
    current_stack: values.currentStack || null,
    data_availability: values.dataAvailability,
    project_type: values.projectType,
    budget: values.budget,
    timeline: values.timeline,
    name: values.name,
    email: values.email,
    company: values.company || null,
    role: values.role || null,
    website: values.website || null,
  };

  if (!client) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[Synaptiq] Supabase not configured - request not persisted:",
        payload,
      );
    }
    return { ok: true, persisted: false };
  }

  try {
    const { error } = await client.from("project_requests").insert(payload);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, persisted: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Something went wrong.",
    };
  }
}
