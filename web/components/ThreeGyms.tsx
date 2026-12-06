import Image from "next/image";
import Link from "next/link";
import { LOCATIONS } from "@/content/locations";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";

/**
 * "One membership, all three gyms" module. Reused on program, location,
 * competitive and private training pages. Each card links to that location's
 * page and offers directions and click-to-call.
 */
export default function ThreeGyms({
  dark = true,
  heading = "One Membership, Three Gyms",
  intro = "Your membership gives you access to the full Box2Fit experience across all three locations. Train wherever works for you.",
}: {
  dark?: boolean;
  heading?: string;
  intro?: string;
}) {
  const text = dark ? "text-white" : "text-black";
  const sub = dark ? "text-white/75" : "text-black/70";
  const card = dark ? "border-white/15 bg-neutral-950" : "border-black/10 bg-neutral-50";

  return (
    <section className={dark ? "bg-black" : "bg-white"}>
      <div className={`mx-auto max-w-7xl px-5 py-16 sm:py-20 ${text}`}>
        <div className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            Three Gyms, One Community
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">{heading}</h2>
          <p className={`mt-4 text-base leading-relaxed ${sub}`}>{intro}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {LOCATIONS.map((l) => (
            <div
              key={l.slug}
              className={`relative flex flex-col overflow-hidden border ${card}`}
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <div className="relative w-full bg-neutral-900" style={{ aspectRatio: "16 / 10" }}>
                <Image
                  src={l.exterior}
                  alt={`${l.name} gym exterior`}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
                  {l.city}
                </h3>
                <p className={`mt-2 flex-1 text-sm ${sub}`}>{l.address}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <Link
                  href={`/locations/${l.slug}`}
                  aria-label={`${l.city} gym details`}
                  className={`${text} underline underline-offset-4 hover:opacity-70`}
                >
                  Gym details
                </Link>
                <a
                  href={l.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Directions to Box2Fit ${l.city}`}
                  className={`${text} underline underline-offset-4 hover:opacity-70`}
                >
                  Directions
                </a>
                <a
                  href={SITE.phoneHref}
                  aria-label={`Call Box2Fit ${l.city}`}
                  className={`${text} underline underline-offset-4 hover:opacity-70`}
                >
                  Call
                </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
