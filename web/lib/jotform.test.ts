// Unit tests for the JotForm field mapping and request building. Run with
// `npm test` (compiles via tsconfig.test.json, then node --test). These use a
// mocked fetch and never contact the real JotForm account.

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildJotformBody,
  submitToJotform,
  CONTACT_FIELD_MAP,
  FREE_TRIAL_FIELD_MAP,
  JOTFORM_SUBMIT_BASE,
} from "./jotform";

test("buildJotformBody maps our contact fields to JotForm keys", () => {
  const body = buildJotformBody(CONTACT_FIELD_MAP, {
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "778-555-0000",
    message: "Hello there",
  });
  assert.equal(body.get("q3_name[first]"), "Jane Doe");
  assert.equal(body.get("q4_email"), "jane@example.com");
  assert.equal(body.get("q5_phone[full]"), "778-555-0000");
  assert.equal(body.get("q6_message"), "Hello there");
});

test("buildJotformBody maps our free-trial fields to JotForm keys", () => {
  const body = buildJotformBody(FREE_TRIAL_FIELD_MAP, {
    name: "Sam Lee",
    email: "sam@example.com",
    phone: "604 555 1212",
    location: "White Rock",
    program: "Boxing & Fitness",
  });
  assert.equal(body.get("q3_name[first]"), "Sam Lee");
  assert.equal(body.get("q6_location"), "White Rock");
  assert.equal(body.get("q7_program"), "Boxing & Fitness");
});

test("buildJotformBody skips empty, null, undefined and unmapped fields", () => {
  const body = buildJotformBody(FREE_TRIAL_FIELD_MAP, {
    name: "Sam",
    email: "",
    phone: null,
    location: "Cloverdale",
    program: undefined,
    honeypot: "ignored",
  });
  assert.equal(body.get("q3_name[first]"), "Sam");
  assert.equal(body.get("q6_location"), "Cloverdale");
  assert.equal(body.has("q4_email"), false);
  assert.equal(body.has("q5_phone[full]"), false);
  assert.equal(body.has("q7_program"), false);
  // An unmapped field never leaks into the payload under any key.
  assert.equal([...body.values()].includes("ignored"), false);
});

test("submitToJotform posts form-encoded to the submit endpoint", async () => {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  const fakeFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response("ok", { status: 200 });
  }) as typeof fetch;

  await submitToJotform(
    "251234567890",
    CONTACT_FIELD_MAP,
    { name: "Jo", email: "jo@x.co", message: "Hi" },
    fakeFetch,
  );

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${JOTFORM_SUBMIT_BASE}/251234567890`);
  assert.equal(calls[0].init.method, "POST");
  const headers = calls[0].init.headers as Record<string, string>;
  assert.equal(headers["Content-Type"], "application/x-www-form-urlencoded");
  const sent = new URLSearchParams(String(calls[0].init.body));
  assert.equal(sent.get("q3_name[first]"), "Jo");
  assert.equal(sent.get("q4_email"), "jo@x.co");
  assert.equal(sent.get("q6_message"), "Hi");
});

test("submitToJotform throws on a non-2xx response (fail closed)", async () => {
  const fakeFetch = (async () => new Response("no", { status: 500 })) as typeof fetch;
  await assert.rejects(
    () => submitToJotform("251234567890", CONTACT_FIELD_MAP, { name: "Jo" }, fakeFetch),
    /JotForm submit failed \(500\)/,
  );
});
