import Link from "next/link";

const RED = "#E11D2A";

/**
 * Permanent "Book Your Free Class" button pinned to the bottom of the viewport
 * on phones (brief section 7). Hidden from the md breakpoint (768px) up. A
 * matching spacer is rendered in the footer so it never hides the last line of
 * the footer.
 */
export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <Link
        href="/free-class"
        className="block rounded px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
        style={{ backgroundColor: RED }}
      >
        Book Your Free Class
      </Link>
    </div>
  );
}
