"use client";

import { useState } from "react";

const RED = "#E11D2A";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error || "Something went wrong. Please try again.");
        return; // keep the form filled in
      }
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please try again or email us directly.");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-lg border border-green-600/30 bg-green-50 p-6 text-center">
        <p className="text-lg font-bold text-green-800">Thanks — message sent!</p>
        <p className="mt-1 text-green-700">
          We&rsquo;ll get back to you soon. For anything urgent, call{" "}
          <a href="tel:+17783846284" className="font-semibold underline">
            (778) 384-6284
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Name" required />
        <Field name="email" label="Email" type="email" required />
      </div>
      <Field name="phone" label="Phone" type="tel" />
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">
          Message <span style={{ color: RED }}>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded border border-black/20 px-3 py-2 outline-none focus:border-black"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 disabled:opacity-60"
        style={{ backgroundColor: RED }}
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-semibold">
        {label} {required && <span style={{ color: RED }}>*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded border border-black/20 px-3 py-2 outline-none focus:border-black"
      />
    </div>
  );
}
