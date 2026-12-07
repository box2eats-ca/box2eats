// Unit tests for the JotForm field mapping, name/phone splitting and request
// building. Run with `npm test` (compiles via tsconfig.test.json, then
// node --test). These use a mocked fetch and never contact the real JotForm
// account.

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  splitName,
  splitPhone,
  buildContactBody,
  buildFreeTrialBody,
  submitToJotform,
  JOTFORM_SUBMIT_BASE,
} from "./jotform";

test("splitName puts the first word in first and the rest in last", () => {
  assert.deepEqual(splitName("Jane Doe"), { first: "Jane", last: "Doe" });
  assert.deepEqual(splitName("Mary Jane Watson"), { first: "Mary", last: "Jane Watson" });
  assert.deepEqual(splitName("Cher"), { first: "Cher", last: "" });
  assert.deepEqual(splitName("  Jane   Doe  "), { first: "Jane", last: "Doe" });
});

test("splitPhone handles 10-digit, 11-digit-with-1, and other formats", () => {
  assert.deepEqual(splitPhone("778-555-0000"), { area: "778", phone: "5550000" });
  assert.deepEqual(splitPhone("604 555 1212"), { area: "604", phone: "5551212" });
  assert.deepEqual(splitPhone("1 (604) 555-1212"), { area: "604", phone: "5551212" });
  // Not 10 or 11-with-1 digits: whole original string goes into phone.
  assert.deepEqual(splitPhone("555-1212"), { area: "", phone: "555-1212" });
  assert.deepEqual(splitPhone("+44 20 7946 0958"), { area: "", phone: "+44 20 7946 0958" });
});

test("buildContactBody maps to the live contact keys", () => {
  const body = buildContactBody({
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "778-555-0000",
    message: "Hello there",
  });
  assert.equal(body.get("q2_name[first]"), "Jane");
  assert.equal(body.get("q2_name[last]"), "Doe");
  assert.equal(body.get("q3_email"), "jane@example.com");
  assert.equal(body.get("q4_phone[area]"), "778");
  assert.equal(body.get("q4_phone[phone]"), "5550000");
  assert.equal(body.get("q5_message"), "Hello there");
});

test("buildFreeTrialBody maps to the live free-class keys incl. gender", () => {
  const body = buildFreeTrialBody({
    name: "Sam Lee",
    email: "sam@example.com",
    phone: "1 (604) 555-1212",
    gender: "Female",
    location: "Box2Fit White Rock",
    program: "Boxing & Fitness",
  });
  assert.equal(body.get("q2_name[first]"), "Sam");
  assert.equal(body.get("q2_name[last]"), "Lee");
  assert.equal(body.get("q3_email"), "sam@example.com");
  assert.equal(body.get("q4_phone[area]"), "604");
  assert.equal(body.get("q4_phone[phone]"), "5551212");
  assert.equal(body.get("q5_gender"), "Female");
  assert.equal(body.get("q6_location"), "Box2Fit White Rock");
  assert.equal(body.get("q7_program"), "Boxing & Fitness");
});

test("buildFreeTrialBody omits gender and empty last name when absent", () => {
  const body = buildFreeTrialBody({
    name: "Cher",
    email: "cher@example.com",
    phone: "604 555 1212",
    location: "Box2Fit Cloverdale",
    program: "Kids Boxing",
  });
  assert.equal(body.get("q2_name[first]"), "Cher");
  assert.equal(body.has("q2_name[last]"), false);
  assert.equal(body.has("q5_gender"), false);
  assert.equal(body.get("q6_location"), "Box2Fit Cloverdale");
});

test("submitToJotform posts the form-encoded body to the submit endpoint", async () => {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  const fakeFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response("ok", { status: 200 });
  }) as typeof fetch;

  const body = buildContactBody({ name: "Jo Kim", email: "jo@x.co", message: "Hi" });
  await submitToJotform("263396903878273", body, fakeFetch);

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${JOTFORM_SUBMIT_BASE}/263396903878273`);
  assert.equal(calls[0].init.method, "POST");
  const headers = calls[0].init.headers as Record<string, string>;
  assert.equal(headers["Content-Type"], "application/x-www-form-urlencoded");
  const sent = new URLSearchParams(String(calls[0].init.body));
  assert.equal(sent.get("q2_name[first]"), "Jo");
  assert.equal(sent.get("q2_name[last]"), "Kim");
  assert.equal(sent.get("q5_message"), "Hi");
});

test("submitToJotform throws on a non-2xx response (fail closed)", async () => {
  const fakeFetch = (async () => new Response("no", { status: 500 })) as typeof fetch;
  await assert.rejects(
    () => submitToJotform("263396903878273", new URLSearchParams({ a: "b" }), fakeFetch),
    /JotForm submit failed \(500\)/,
  );
});
