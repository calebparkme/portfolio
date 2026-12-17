"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/dictionaries/types";

export default function Header({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const links = [
    { href: "#about", label: dict.nav.about },
    { href: "#gallery", label: dict.nav.gallery },
    { href: "#contact", label: dict.nav.contact },
  ];
  const otherLocaleHref = locale === "en" ? "/ko/" : "/";
  const [overHero, setOverHero] = useState(true);

  // The difference blend is unreadable on bright hero photos, so the header
  // is plain white there and switches to the blend once the hero has scrolled
  // past the header's own height.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const update = () =>
      setOverHero(hero.getBoundingClientRect().bottom > 72);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${
        overHero
          ? "[text-shadow:0_1px_6px_rgba(0,0,0,0.45)]"
          : "mix-blend-difference"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/25 to-transparent transition-opacity duration-300 ${
          overHero ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-6 py-4 text-white sm:px-10 sm:py-6">
        <a href="#top" className="text-sm font-medium tracking-[0.2em] whitespace-nowrap uppercase">
          Caleb Park
        </a>
        <div className="contents sm:flex sm:items-center sm:gap-7">
          <nav className="order-last flex basis-full items-center gap-6 text-xs tracking-[0.15em] whitespace-nowrap uppercase sm:order-none sm:basis-auto sm:gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="opacity-80 transition-opacity hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={otherLocaleHref}
            hrefLang={locale === "en" ? "ko" : "en"}
            className="rounded-full border border-white/50 px-3 py-1 text-[10px] tracking-[0.15em] whitespace-nowrap uppercase opacity-80 transition-all hover:border-white hover:opacity-100"
          >
            {dict.languageSwitch.label}
          </a>
        </div>
      </div>
    </header>
  );
}
