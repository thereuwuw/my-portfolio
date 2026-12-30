import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
}

export function FormField({
  id,
  label,
  error,
  multiline = false,
  type = "text",
  ...field
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "mt-2 block w-full rounded-xl border bg-card px-4 py-3 text-base text-foreground",
      error ? "border-2 border-error" : "border-border-strong",
    ),
    ...field,
  };

  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea rows={6} {...shared} />
      ) : (
        <input type={type} {...shared} />
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-2 text-sm text-error">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
