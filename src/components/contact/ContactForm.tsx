"use client";

import { Send } from "lucide-react";
import { useId, useRef, useState } from "react";
import { MascotIllustration } from "@/components/mascot/MascotIllustration";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Loading";
import { site } from "@/data/site";
import { parseContact } from "@/lib/validations";
import type { ContactErrors, ContactResponse } from "@/types/contact";
import { FormField } from "./FormField";

type Status = "idle" | "sending" | "sent" | "failed" | "not_configured";

export function ContactForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    const field = firstInvalid && formRef.current?.elements.namedItem(firstInvalid);
    if (field instanceof HTMLElement) field.focus();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const { errors: found } = parseContact(data);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      showErrors(found);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as ContactResponse;
      if (result.ok) {
        form.reset();
        setStatus("sent");
      } else if (result.code === "invalid" && result.errors) {
        setStatus("idle");
        showErrors(result.errors);
      } else {
        setStatus(result.code === "not_configured" ? "not_configured" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
      <p className="text-muted">All fields are required.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id={`${id}-name`}
          name="name"
          label="Full Name"
          autoComplete="name"
          error={errors.name}
        />
        <FormField
          id={`${id}-email`}
          name="email"
          type="email"
          label="Email Address"
          autoComplete="email"
          error={errors.email}
        />
      </div>
      <FormField
        id={`${id}-subject`}
        name="subject"
        label="Subject"
        error={errors.subject}
      />
      <FormField
        id={`${id}-message`}
        name="message"
        label="Message"
        multiline
        error={errors.message}
      />
      {/* Hidden from people; automated spam tends to fill it in. */}
      <div hidden>
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" aria-disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
        <Send aria-hidden className="size-4.5" />
      </Button>

      <div role="status">
        {status === "sending" && <Loading label="Sending your message…" />}
        {status === "sent" && (
          <div className="flex items-center gap-5 rounded-card bg-tint p-6">
            <MascotIllustration pose="celebrating" className="w-24 shrink-0" />
            <p className="font-medium text-success">
              Message sent successfully! Thanks for reaching out. I&apos;ll get
              back to you as soon as I can.
            </p>
          </div>
        )}
      </div>
      <div role="alert">
        {status === "failed" && (
          <FormAlert>
            Something went wrong. Please try again or contact me directly via
            email.
          </FormAlert>
        )}
        {status === "not_configured" && (
          <FormAlert>
            Your message was not sent, because this form isn&apos;t connected to
            an email service yet. What you wrote is still here.
          </FormAlert>
        )}
      </div>
    </form>
  );
}

function FormAlert({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-card border-2 border-error p-5">
      <p className="font-medium text-error">{children}</p>
      {site.email && (
        <a
          href={`mailto:${site.email}`}
          className="mt-2 inline-block font-medium text-primary underline underline-offset-4"
        >
          {site.email}
        </a>
      )}
    </div>
  );
}
