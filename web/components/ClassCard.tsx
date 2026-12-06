import Link from "next/link";

const RED = "#E11D2A";

type ClassCardProps = {
  title: string;
  blurb?: string;
  href: string;
  image?: string;
};

export default function ClassCard({ title, blurb, href, image }: ClassCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-lg bg-neutral-900 text-white"
    >
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-300 group-hover:scale-105 group-hover:opacity-70"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="relative p-5">
        <h3 className="text-xl font-black uppercase tracking-tight">{title}</h3>
        {blurb && <p className="mt-1 line-clamp-2 text-sm text-white/75">{blurb}</p>}
        <span
          className="mt-3 inline-block text-xs font-bold uppercase tracking-widest"
          style={{ color: RED }}
        >
          Learn more →
        </span>
      </div>
    </Link>
  );
}
