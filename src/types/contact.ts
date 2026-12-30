export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      code: "invalid" | "not_configured" | "send_failed";
      errors?: ContactErrors;
    };
