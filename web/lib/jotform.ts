// JotForm submission routing for the contact and free-class booking forms.
//
// Both /api/contact and /api/free-trial submit server-side to JotForm's form
// submit endpoint (https://submit.jotform.com/submit/<FORM_ID>), form-encoded,
// using each form's own field keys. Posting to the submit endpoint, rather than
// the REST API, makes JotForm treat it as a normal submission so the form's own
// notification emails fire (both forms email box2fit@gmail.com), and it needs no
// API key. The form-ID env vars are documented in web/.env.example.
//
// The field keys below are the live keys read from the client's public forms:
//   Free class booking (263397441670261):
//     q2_name[first] q2_name[last] q3_email q4_phone[area] q4_phone[phone]
//     q5_gender q6_location q7_program
//   Contact (263396903878273):
//     q2_name[first] q2_name[last] q3_email q4_phone[area] q4_phone[phone]
//     q5_message
// If a form is rebuilt and its fields are renumbered, update the keys here.

export const JOTFORM_SUBMIT_BASE = "https://submit.jotform.com/submit";

/** Split a single name into JotForm first/last on the first space: the first
 *  word is the first name, the remainder the last name. One word leaves last
 *  empty. */
export function splitName(full: string): { first: string; last: string } {
  const trimmed = (full ?? "").trim();
  const idx = trimmed.indexOf(" ");
  if (idx === -1) return { first: trimmed, last: "" };
  return { first: trimmed.slice(0, idx), last: trimmed.slice(idx + 1).trim() };
}

/** Split a phone into JotForm area/phone. Strips non-digits and drops a leading
 *  1 on an 11-digit number; a clean 10-digit number splits 3 + 7. Anything else
 *  goes whole into `phone` (the original string) with an empty area. */
export function splitPhone(raw: string): { area: string; phone: string } {
  let d = (raw ?? "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  if (d.length === 10) return { area: d.slice(0, 3), phone: d.slice(3) };
  return { area: "", phone: raw ?? "" };
}

/** Set a param only when the value is a non-empty string, so we never post
 *  blank keys to JotForm. */
function setIf(params: URLSearchParams, key: string, value: unknown): void {
  if (value === undefined || value === null) return;
  const s = String(value);
  if (s === "") return;
  params.set(key, s);
}

export type ContactData = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export type FreeTrialData = {
  name?: string;
  email?: string;
  phone?: string;
  gender?: string;
  location?: string;
  program?: string;
};

/** Build the Contact form submission body with the live JotForm field keys. */
export function buildContactBody(data: ContactData): URLSearchParams {
  const p = new URLSearchParams();
  if (data.name) {
    const { first, last } = splitName(data.name);
    setIf(p, "q2_name[first]", first);
    setIf(p, "q2_name[last]", last);
  }
  setIf(p, "q3_email", data.email);
  if (data.phone) {
    const { area, phone } = splitPhone(data.phone);
    setIf(p, "q4_phone[area]", area);
    setIf(p, "q4_phone[phone]", phone);
  }
  setIf(p, "q5_message", data.message);
  return p;
}

/** Build the free-class booking submission body with the live JotForm field
 *  keys. `location` and `program` pass through unchanged (their option values
 *  already match the JotForm dropdowns), and `gender` is optional. */
export function buildFreeTrialBody(data: FreeTrialData): URLSearchParams {
  const p = new URLSearchParams();
  if (data.name) {
    const { first, last } = splitName(data.name);
    setIf(p, "q2_name[first]", first);
    setIf(p, "q2_name[last]", last);
  }
  setIf(p, "q3_email", data.email);
  if (data.phone) {
    const { area, phone } = splitPhone(data.phone);
    setIf(p, "q4_phone[area]", area);
    setIf(p, "q4_phone[phone]", phone);
  }
  setIf(p, "q5_gender", data.gender);
  setIf(p, "q6_location", data.location);
  setIf(p, "q7_program", data.program);
  return p;
}

/**
 * Submit a pre-built body to JotForm's form endpoint. Throws on a non-2xx
 * response so the caller can fail closed (never report success while the lead
 * reached nobody). `fetchImpl` is injectable so the mapping and request shape
 * can be unit-tested without hitting the real JotForm account.
 */
export async function submitToJotform(
  formId: string,
  body: URLSearchParams,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const res = await fetchImpl(`${JOTFORM_SUBMIT_BASE}/${encodeURIComponent(formId)}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`JotForm submit failed (${res.status})`);
}
