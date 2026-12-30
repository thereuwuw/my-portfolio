import type { ContactErrors, ContactFields } from "@/types/contact";

export const contactLimits = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the form and the API route, so both apply the same rules. */
export function parseContact(input: unknown): {
  fields: ContactFields;
  errors: ContactErrors;
} {
  const source = (
    typeof input === "object" && input !== null ? input : {}
  ) as Record<string, unknown>;
  const read = (key: keyof ContactFields) => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const fields: ContactFields = {
    // Line breaks are collapsed because these end up in email headers.
    name: read("name").replace(/\s+/g, " "),
    email: read("email"),
    subject: read("subject").replace(/\s+/g, " "),
    message: read("message"),
  };
  const errors: ContactErrors = {};

  if (!fields.name) errors.name = "Enter your full name.";
  if (!fields.email) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(fields.email))
    errors.email = "Enter an email address like name@example.com.";
  if (!fields.subject) errors.subject = "Enter a subject.";
  if (!fields.message) errors.message = "Write a message.";

  for (const key of Object.keys(contactLimits) as (keyof ContactFields)[]) {
    if (fields[key].length > contactLimits[key])
      errors[key] = `Keep this under ${contactLimits[key]} characters.`;
  }

  return { fields, errors };
}
