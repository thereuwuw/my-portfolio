/** Joins class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function isExternalUrl(href: string) {
  return /^https?:\/\//.test(href);
}
