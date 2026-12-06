import { type ReactNode } from "react";

export const RED = "#E11D2A";

type SectionProps = {
  children: ReactNode;
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
  className?: string;
};

export default function Section({
  children,
  id,
  eyebrow,
  title,
  intro,
  dark = false,
  center = false,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-black text-white" : "bg-white text-black"} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        {(eyebrow || title || intro) && (
          <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}`}>
            {eyebrow && (
              <p
                className="mb-2 text-sm font-bold uppercase tracking-widest"
                style={{ color: RED }}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/70" : "text-black/70"}`}>
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
