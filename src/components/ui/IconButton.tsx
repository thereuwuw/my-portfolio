import { cn } from "@/lib/utils";

/** Square icon control. Always give it an accessible name. */
export function IconButton({
  className,
  type = "button",
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-tint",
        className,
      )}
      {...props}
    />
  );
}
