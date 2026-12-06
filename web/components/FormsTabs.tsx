"use client";

import { useEffect, useState } from "react";
import EmbedFrame from "./EmbedFrame";

const RED = "#E11D2A";

const TABS = [
  {
    id: "waiver",
    label: "Waiver Form",
    src: "https://form.jotform.com/212646182016248",
  },
  {
    id: "cancellation",
    label: "Cancellation Form",
    src: "https://form.jotform.com/212646719362258",
  },
] as const;

export default function FormsTabs() {
  const [active, setActive] = useState<string>("waiver");

  useEffect(() => {
    const apply = () => {
      const h = window.location.hash.replace("#", "");
      if (TABS.some((t) => t.id === h)) setActive(h);
    };
    apply(); // initial load / cross-page navigation to #waiver|#cancellation
    window.addEventListener("hashchange", apply); // same-page nav from menu/footer
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <div>
      <div role="tablist" className="mb-6 flex flex-wrap justify-center gap-3">
        {TABS.map((t) => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActive(t.id);
                history.replaceState(null, "", `#${t.id}`);
              }}
              className="rounded px-6 py-3 text-sm font-bold uppercase tracking-wide transition"
              style={
                isActive
                  ? { backgroundColor: RED, color: "#fff" }
                  : { backgroundColor: "#f3f3f3", color: "#111" }
              }
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {TABS.map((t) => (
        <div key={t.id} role="tabpanel" hidden={active !== t.id}>
          {active === t.id && (
            <EmbedFrame src={t.src} title={`BOX 2 FIT ${t.label}`} height={1100} />
          )}
        </div>
      ))}
    </div>
  );
}
