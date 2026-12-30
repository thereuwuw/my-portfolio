import Link from "next/link";
import { cn, isExternalUrl } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover",
  secondary:
    "border border-border-strong text-foreground hover:border-primary hover:bg-tint",
  light: "bg-softblue text-navy hover:bg-white",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70";

type Variant = keyof typeof variants;

interface ButtonLinkProps
  extends Omit<React.ComponentProps<"a">, "href" | "ref"> {
  href: string;
  variant?: Variant;
}

/** A link styled as a button. Routes use Next's Link; files and URLs use `<a>`. */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], className);

  if (isExternalUrl(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (props.download !== undefined) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: Variant;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}
