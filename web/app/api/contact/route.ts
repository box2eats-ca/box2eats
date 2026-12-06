// Contact form handler.
//
// Default behaviour: email the submission to the gym inbox via Resend when
// RESEND_API_KEY is configured. Until a provider is provisioned (Resend via
// Vercel Marketplace, or a GoHighLevel webhook), submissions are logged and
// accepted so the form works in development. Wire the real destination here.
//
// To send email: set RESEND_API_KEY and CONTACT_TO in the environment.
// To route into GoHighLevel instead: POST the payload to GHL_WEBHOOK_URL.
// To route into the client's JotForm account: set JOTFORM_CONTACT_FORM_ID.

import { submitToJotform, CONTACT_FIELD_MAP } from "@/lib/jotform";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

const CONTACT_TO = process.env.CONTACT_TO || "box2fit@gmail.com";

function valid(p: ContactPayload) {
  return (
    typeof p.name === "string" &&
    p.name.trim().length > 1 &&
    typeof p.email === "string" &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email) &&
    typeof p.message === "string" &&
    p.message.trim().length > 1
  );
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!valid(body)) {
    return Response.json(
      { ok: false, error: "Please fill in your name, a valid email, and a message." },
      { status: 422 }
    );
  }

  const text = `New Box 2 Fit enquiry
Name: ${body.name}
Email: ${body.email}
Phone: ${body.phone || "-"}

${body.message}`;

  try {
    // First choice: the client's JotForm account, if a form ID is configured.
    // Fires the form's own notification emails. Throws on failure so we fail
    // closed rather than fall through to another provider.
    if (process.env.JOTFORM_CONTACT_FORM_ID) {
      await submitToJotform(process.env.JOTFORM_CONTACT_FORM_ID, CONTACT_FIELD_MAP, body);
      return Response.json({ ok: true });
    }

    // Next: GoHighLevel webhook, if configured.
    if (process.env.GHL_WEBHOOK_URL) {
      const res = await fetch(process.env.GHL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`GHL webhook ${res.status}`);
      return Response.json({ ok: true });
    }

    // Otherwise: email via Resend, if configured.
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || "Box 2 Fit <onboarding@resend.dev>",
          to: [CONTACT_TO],
          reply_to: body.email,
          subject: `Website enquiry from ${body.name}`,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return Response.json({ ok: true });
    }

    // No provider configured. In production this is a misconfiguration - fail
    // CLOSED so we never tell a visitor their message was sent while the lead
    // reaches no inbox. In development, log and accept so the form is testable.
    if (process.env.NODE_ENV === "production") {
      console.error(
        "[contact] no provider configured (set JOTFORM_CONTACT_FORM_ID, GHL_WEBHOOK_URL or RESEND_API_KEY)"
      );
      return Response.json(
        {
          ok: false,
          error:
            "We couldn't send your message right now. Please email us directly at box2fit@gmail.com or call (778) 384-6284.",
        },
        { status: 503 }
      );
    }
    console.log("[contact] (dev, no provider configured) submission:\n" + text);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json(
      { ok: false, error: "Something went wrong sending your message. Please try again or email us directly." },
      { status: 502 }
    );
  }
}
