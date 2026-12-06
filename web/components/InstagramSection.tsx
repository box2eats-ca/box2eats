import Image from "next/image";
import { cacheLife } from "next/cache";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";
const IG_HANDLE = "box_2_fit";

type IgPost = {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

/**
 * Fetch the latest posts from the Instagram Graph API (Instagram API with
 * Instagram Login) server-side, cached for ~1 hour. Returns null when there is
 * no token or the API errors, so the section can render a safe fallback and
 * never break the page. Real posts only, never placeholders.
 */
async function getInstagramPosts(): Promise<IgPost[] | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=8&access_token=${token}`
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: IgPost[] };
    const posts = Array.isArray(json.data) ? json.data : null;
    return posts && posts.length ? posts : null;
  } catch {
    return null;
  }
}

export default async function InstagramSection() {
  const posts = await getInstagramPosts();

  return (
    <section id="instagram" className="scroll-mt-24 bg-neutral-100 text-neutral-900">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        {posts ? (
          <>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                  @{IG_HANDLE}
                </p>
                <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Follow The Journey</h2>
              </div>
              <FollowButton />
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {posts.slice(0, 8).map((post) => (
                <IgTile key={post.id} post={post} />
              ))}
            </ul>
          </>
        ) : (
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              @{IG_HANDLE}
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Follow Us On Instagram</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              See the latest from inside the gyms, class highlights and our community.
            </p>
            <div className="mt-7">
              <FollowButton />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FollowButton() {
  return (
    <a
      href={SITE.social.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      style={{ backgroundColor: RED, clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px)" }}
    >
      Follow on Instagram
    </a>
  );
}

function IgTile({ post }: { post: IgPost }) {
  const isVideo = post.media_type === "VIDEO";
  const src = isVideo ? post.thumbnail_url || post.media_url : post.media_url;
  const alt = post.caption
    ? post.caption.replace(/\s+/g, " ").trim().slice(0, 120)
    : "Box2Fit Instagram post";

  return (
    <li>
      <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-square overflow-hidden bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {/* Instagram CDN URLs are signed and short-lived; serve them unoptimized. */}
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {isVideo && (
          <span
            aria-hidden
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        )}
      </a>
    </li>
  );
}
