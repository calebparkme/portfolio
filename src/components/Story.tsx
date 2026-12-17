import { withBasePath } from "@/lib/basePath";
import type { GalleryPhoto } from "@/lib/gallery";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/dictionaries/types";

// Fixed UTC so the built date does not depend on the build machine.
function formatDate(timestamp: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
    year: "numeric",
    month: locale === "ko" ? "numeric" : "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(timestamp));
}

export default function Story({
  dict,
  post,
  locale,
}: {
  dict: Dictionary["story"];
  post: GalleryPhoto;
  locale: Locale;
}) {
  return (
    <section id="story" className="mx-auto max-w-6xl px-6 pb-24 sm:px-10 sm:pb-32">
      <p className="mb-10 text-xs tracking-[0.3em] text-neutral-400 uppercase">{dict.kicker}</p>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-16">
        <div className="sm:col-span-3">
          <img
            src={withBasePath(post.thumb ?? post.src)}
            srcSet={
              post.thumb
                ? `${withBasePath(post.thumb)} 800w, ${withBasePath(post.src)} ${post.width}w`
                : undefined
            }
            sizes="(min-width: 640px) 60vw, 100vw"
            alt={post.alt}
            width={post.width}
            height={post.height}
            className="h-auto w-full rounded-sm"
          />
        </div>
        <div className="flex flex-col justify-center sm:col-span-2">
          <p className="text-base leading-relaxed whitespace-pre-line text-neutral-700">
            {post.caption}
          </p>
          <div className="mt-6 flex items-center gap-4 text-xs tracking-wide text-neutral-400">
            {post.timestamp && (
              <time dateTime={post.timestamp}>{formatDate(post.timestamp, locale)}</time>
            )}
            {post.permalink && (
              <a
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="tracking-[0.2em] uppercase hover:text-neutral-700"
              >
                {dict.viewOnInstagram}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
