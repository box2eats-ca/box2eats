// JotForm submission routing for the contact and free-trial forms.
//
// Both /api/contact and /api/free-trial submit server-side to JotForm's form
// submit endpoint (https://submit.jotform.com/submit/<FORM_ID>), form-encoded,
// using each form's own field keys (q3_name[first], q4_email, ...). Posting to
// the submit endpoint, rather than the REST API, makes JotForm treat it as a
// normal submission so the form's own notification emails fire, and it needs no
// API key. The env vars are documented in web/.env.example.
//
// The form IDs come from the environment and are unset until the client's forms
// exist, so the routes fall back to their current providers (GoHighLevel, then
// Resend) and behave exactly as before. The field maps below are PLACEHOLDERS:
// once the real forms are built, update the right-hand JotForm keys to the
// actual input names (read them from the live form's HTML, e.g. an input named
// "q3_name[first]").

export const JOTFORM_SUBMIT_BASE = "https://submit.jotform.com/submit";

export type JotformFieldMap = Record<string, string>;

/** Contact form field -> JotForm field key. PLACEHOLDER until the form exists. */
export const CONTACT_FIELD_MAP: JotformFieldMap = {
  name: "q3_name[first]",
  email: "q4_email",
  phone: "q5_phone[full]",
  message: "q6_message",
};

/** Free-trial form field -> JotForm field key. PLACEHOLDER until the form exists. */
export const FREE_TRIAL_FIELD_MAP: JotformFieldMap = {
  name: "q3_name[first]",
  email: "q4_email",
  phone: "q5_phone[full]",
  location: "q6_location",
  program: "q7_program",
};

/**
 * Build a form-encoded body: our field names mapped to JotForm field keys.
 * Empty, null and missing values are skipped so we never post blank keys, and
 * fields not present in the map are ignored.
 */
export function buildJotformBody(
  fieldMap: JotformFieldMap,
  data: Record<string, unknown>,
): URLSearchParams {
  const params = new URLSearchParams();
  for (const [ours, jotformKey] of Object.entries(fieldMap)) {
    const value = data[ours];
    if (value === undefined || value === null || value === "") continue;
    params.set(jotformKey, String(value));
  }
  return params;
}

/**
 * Submit a lead to JotForm's form endpoint. Throws on a non-2xx response so the
 * caller can fail closed (never report success while the lead reached nobody).
 * `fetchImpl` is injectable so the mapping and request shape can be unit-tested
 * without hitting the real JotForm account.
 */
export async function submitToJotform(
  formId: string,
  fieldMap: JotformFieldMap,
  data: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const body = buildJotformBody(fieldMap, data);
  const res = await fetchImpl(`${JOTFORM_SUBMIT_BASE}/${encodeURIComponent(formId)}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`JotForm submit failed (${res.status})`);
}
