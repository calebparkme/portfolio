"use client";

import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/basePath";
import type { Dictionary } from "@/dictionaries/types";

const VIDEO_ID = "aKJavv4yyfw";

// The iframe mounts only after a press, so the page makes no YouTube request
// on load; youtube-nocookie.com is YouTube's privacy-enhanced embed domain.
export default function Film({ dict }: { dict: Dictionary["film"] }) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // The pressed button unmounts; without this, keyboard focus drops to the page.
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  return (
    <section id="film" className="mx-auto max-w-6xl px-6 pb-24 sm:px-10 sm:pb-32">
      <p className="mb-10 text-xs tracking-[0.3em] text-neutral-400 uppercase">
        {dict.kicker}
      </p>
      <div className="mx-auto w-full sm:w-4/5">
        <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-neutral-100">
          {playing ? (
            <iframe
              ref={frameRef}
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title={dict.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${dict.playLabel}: ${dict.title}`}
              className="group absolute inset-0 block h-full w-full cursor-pointer"
            >
              <img
                src={withBasePath("/film/chasing-steelhead.jpg")}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/10 transition-colors group-hover:bg-black/30 sm:h-20 sm:w-20">
                <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-white sm:h-6 sm:w-6" aria-hidden="true">
                  <path d="M6 4l14 8-14 8z" />
                </svg>
              </span>
            </button>
          )}
        </div>
        <h3 className="mt-5 text-lg font-light tracking-wide text-neutral-800">
          {dict.title}
        </h3>
        <p className="mt-1 text-sm text-neutral-500">{dict.description}</p>
      </div>
    </section>
  );
}
