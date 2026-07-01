import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function FieldShell({
  label,
  htmlFor,
  hint,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
          {label}
          {optional ? (
            <span className="ml-1.5 text-xs font-normal text-muted">
              (optional)
            </span>
          ) : null}
        </label>
      </div>
      {hint ? <p className="mb-2 text-xs text-muted">{hint}</p> : null}
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export function TextInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputBase, className)} {...props} />;
}

export function TextArea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea className={cn(inputBase, "min-h-32 resize-y", className)} {...props} />
  );
}

export function SelectableCard({
  selected,
  multiple,
  label,
  onClick,
}: {
  selected: boolean;
  multiple?: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all",
        selected
          ? "border-brand bg-brand/10 text-foreground"
          : "border-border bg-surface-2 text-muted hover:border-brand/40 hover:text-foreground",
      )}
    >
      <span className="font-medium">{label}</span>
      <span
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center border transition-colors",
          multiple ? "rounded-md" : "rounded-full",
          selected ? "border-brand bg-brand text-white" : "border-border",
        )}
      >
        {selected ? <Check className="h-3.5 w-3.5" /> : null}
      </span>
    </button>
  );
}
