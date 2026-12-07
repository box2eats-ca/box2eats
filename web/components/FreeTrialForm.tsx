"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LOCATIONS } from "@/content/locations";

const RED = "#E11D2A";

// Program options for the booking form. Matches the brief's program list and
// stays independent of the program card data so it is easy to edit.
const PROGRAM_OPTIONS = [
  "Not sure yet, help me choose",
  "Boxing & Fitness",
  "Technical Boxing",
  "Competitive Boxing Team",
  "Kids Boxing",
  "Youth Boxing",
  "Women's Boxing (She Hits)",
  "Beast Camp",
  "Private Boxing Lessons",
  "Personal Training",
  "Punch Out Parkinson's",
];

type Status = "idle" | "sending" | "error";

export default function FreeTrialForm({
  compact = false,
  dark = false,
}: {
  compact?: boolean;
  dark?: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // Field/label styling adapts to the surface the form sits on: light by
  // default, or a dark surface (/free-class reserve card) when `dark`.
  const labelCls = `mb-1 block text-sm font-semibold${dark ? " text-white" : ""}`;
  const fieldCls = dark
    ? "w-full rounded border border-white/25 bg-white/[0.06] px-3 py-2 text-base text-white outline-none transition [color-scheme:dark] placeholder:text-white/40 focus:border-white focus-visible:ring-2 focus-visible:ring-white/60"
    : "w-full rounded border border-black/20 bg-white px-3 py-2 text-base text-neutral-900 outline-none focus:border-black focus-visible:ring-2 focus-visible:ring-black/50";
  // Gender radio pills: checked state is brand red on either surface.
  const pillCls = `flex cursor-pointer items-center justify-center rounded border px-3 py-2 text-sm font-semibold transition focus-within:ring-2 has-[:checked]:border-[#E11D2A] has-[:checked]:bg-[#E11D2A] has-[:checked]:text-white ${
    dark
      ? "border-white/25 text-white/80 hover:border-white/50 focus-within:ring-white/60"
      : "border-black/20 text-neutral-700 hover:border-black/40 focus-within:ring-black/40"
  }`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/free-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error || "Something went wrong. Please try again.");
        return;
      }
      // Booked. Send the visitor straight to the waiver, the last step.
      router.push("/forms#waiver");
    } catch {
      setStatus("error");
      setError("Network error. Please try again or call (778) 384-6284.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 text-left">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field name="name" label="Name" required autoComplete="name" labelCls={labelCls} fieldCls={fieldCls} />
        <Field name="email" label="Email" type="email" required autoComplete="email" inputMode="email" labelCls={labelCls} fieldCls={fieldCls} />
      </div>
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field name="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" labelCls={labelCls} fieldCls={fieldCls} />
        <div>
          <label htmlFor="location" className={labelCls}>
            Preferred location <span style={{ color: RED }}>*</span>
          </label>
          <select id="location" name="location" required defaultValue="" className={fieldCls}>
            <option value="" disabled>
              Choose a gym
            </option>
            {LOCATIONS.map((l) => (
              <option key={l.slug} value={l.name}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="program" className={labelCls}>
          Program of interest
        </label>
        <select id="program" name="program" defaultValue={PROGRAM_OPTIONS[0]} className={fieldCls}>
          {PROGRAM_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <fieldset>
        <legend className={labelCls}>Gender</legend>
        <div className="grid grid-cols-2 gap-3">
          {["Male", "Female"].map((g) => (
            <label key={g} className={pillCls}>
              <input type="radio" name="gender" value={g} className="sr-only" />
              {g}
            </label>
          ))}
        </div>
      </fieldset>

      {status === "error" && (
        <p role="alert" className="rounded bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 disabled:opacity-60"
        style={{ backgroundColor: RED }}
      >
        {status === "sending" ? "Booking..." : "Book My Free Class"}
      </button>
      <p className={`text-xs ${dark ? "text-white/60" : "text-black/50"}`}>
        After booking you will complete a quick waiver. Your first group class is free.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
  autoComplete,
  inputMode,
  labelCls,
  fieldCls,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  labelCls: string;
  fieldCls: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label} {required && <span style={{ color: RED }}>*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className={fieldCls}
      />
    </div>
  );
}
