// Free trial (first free class) booking handler.
//
// Captures name, phone, email, preferred location and program of interest,
// then the client redirects the visitor to the waiver. Uses the same
// fail-closed provider pattern as app/api/contact/route.ts: route the lead to
// GoHighLevel (GHL_WEBHOOK_URL) if configured, otherwise email via Resend
// (RESEND_API_KEY). With no provider in production we FAIL CLOSED so we never
// tell a visitor they are booked while the lead reaches no inbox. In
// development we log and accept so the form is testable. The preferred provider
// is the client's JotForm account (set JOTFORM_FREE_TRIAL_FORM_ID), tried ahead
// of GHL and Resend.

import { submitToJotform, buildFreeTrialBody } from "@/lib/jotform";

type FreeTrialPayload = {
  name?: string;
  email?: string;
  phone?: string;
  gender?: string;
  location?: string;
  program?: string;
};

const LEAD_TO = process.env.LEADS_TO || process.env.CONTACT_TO || "box2fit@gmail.com";

function valid(p: FreeTrialPayload) {
  return (
    typeof p.name === "string" &&
    p.name.trim().length > 1 &&
    typeof p.email === "string" &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email) &&
    typeof p.phone === "string" &&
    p.phone.replace(/\D/g, "").length >= 7 &&
    typeof p.location === "string" &&
    p.location.trim().length > 1
  );
}

export async function POST(req: Request) {
  let body: FreeTrialPayload;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!valid(body)) {
    return Response.json(
      {
        ok: false,
        error: "Please fill in your name, a valid email, a phone number and your preferred location.",
      },
      { status: 422 }
    );
  }

  const text = `New Box 2 Fit free class booking
Name: ${body.name}
Email: ${body.email}
Phone: ${body.phone}
Gender: ${body.gender || "-"}
Preferred location: ${body.location}
Program of interest: ${body.program || "Not sure yet"}`;

  try {
    // First choice: the client's JotForm account, if a form ID is configured.
    // Fires the form's own notification emails. Throws on failure so we fail
    // closed rather than fall through to another provider.
    if (process.env.JOTFORM_FREE_TRIAL_FORM_ID) {
      await submitToJotform(process.env.JOTFORM_FREE_TRIAL_FORM_ID, buildFreeTrialBody(body));
      return Response.json({ ok: true });
    }

    // Next: GoHighLevel webhook, if configured.
    if (process.env.GHL_WEBHOOK_URL) {
      const res = await fetch(process.env.GHL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, leadType: "free-trial" }),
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
          to: [LEAD_TO],
          reply_to: body.email,
          subject: `Free class booking from ${body.name}`,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return Response.json({ ok: true });
    }

    // No provider configured. Fail closed in production.
    if (process.env.NODE_ENV === "production") {
      console.error(
        "[free-trial] no lead provider configured (set JOTFORM_FREE_TRIAL_FORM_ID, GHL_WEBHOOK_URL or RESEND_API_KEY)"
      );
      return Response.json(
        {
          ok: false,
          error:
            "We couldn't book your class right now. Please call us at (778) 384-6284 or email box2fit@gmail.com and we'll get you in.",
        },
        { status: 503 }
      );
    }
    console.log("[free-trial] (dev, no provider configured) booking:\n" + text);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[free-trial] send failed:", err);
    return Response.json(
      {
        ok: false,
        error: "Something went wrong booking your class. Please try again or call (778) 384-6284.",
      },
      { status: 502 }
    );
  }
}
