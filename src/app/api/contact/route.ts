import { parseContact } from "@/lib/validations";
import type { ContactResponse } from "@/types/contact";

const MAX_BODY_LENGTH = 20_000;

function reply(body: ContactResponse, status: number) {
  return Response.json(body, { status });
}

/**
 * Sends the contact form through Resend's HTTP API. To use another service,
 * replace the `fetch` call and keep the same responses. Success is reported
 * only after the service accepts the message.
 */
export async function POST(request: Request) {
  let input: unknown;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_LENGTH) return reply({ ok: false, code: "invalid" }, 413);
    input = JSON.parse(body);
  } catch {
    return reply({ ok: false, code: "invalid" }, 400);
  }

  const { fields, errors } = parseContact(input);
  if (Object.keys(errors).length > 0) {
    return reply({ ok: false, code: "invalid", errors }, 400);
  }

  // The honeypot field is invisible to people, so any value means a bot.
  if ((input as { website?: unknown }).website) {
    return reply({ ok: false, code: "invalid" }, 400);
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return reply({ ok: false, code: "not_configured" }, 503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: fields.email,
        subject: `Portfolio: ${fields.subject}`,
        text: `From: ${fields.name} <${fields.email}>\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact email was rejected with status", response.status);
      return reply({ ok: false, code: "send_failed" }, 502);
    }
    return reply({ ok: true }, 200);
  } catch (error) {
    console.error("Contact email request failed", error);
    return reply({ ok: false, code: "send_failed" }, 502);
  }
}
