"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
  Mirrors Squarespace 7.1 "site animations" on shocktalk.io:
  - headings (h1–h3), images, buttons, header items, footer blocks slide up
    from translateY(30%) while fading in; paragraphs and h4s only fade.
  - 0.6s ease; each element's delay is its document index × 0.6s / total.
  - everything inside a section starts once that section enters the
    viewport; the header starts on load.

  The hidden starting state lives in CSS (globals.css §5) and reveals play via
  the Web Animations API with `fill: "forwards"`. Nothing here writes DOM
  attributes: Next streams and hydrates page content after the layout, so
  touching server-rendered markup from here would cause hydration mismatches.

  Keep these selectors in sync with globals.css §5.
*/
export const SLIDE_SELECTOR =
  '[data-reveal="slide"], main h1, main h2, main h3, footer h3';
export const FADE_SELECTOR =
  '[data-reveal="fade"], main p:not(.accordion-desc p), main h4, footer p';
const ALL = `${SLIDE_SELECTOR}, ${FADE_SELECTOR}`;

const DURATION = 600;
const revealed = new WeakSet<Element>();

function play(el: HTMLElement, delay: number) {
  if (revealed.has(el)) return;
  revealed.add(el);
  const slide = el.matches(SLIDE_SELECTOR);
  el.animate(
    slide
      ? [
          { opacity: 0, transform: "translateY(30%)" },
          { opacity: 1, transform: "none" },
        ]
      : [{ opacity: 0 }, { opacity: 1 }],
    { duration: DURATION, delay, easing: "ease", fill: "forwards" },
  );
}

export function SiteAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Delay = document index × 0.6s / total, computed when a section reveals so
    // late-arriving content gets a sensible position too.
    const reveal = (root: Element) => {
      const all = [...document.querySelectorAll<HTMLElement>(ALL)];
      const step = all.length ? DURATION / all.length : 0;
      root
        .querySelectorAll<HTMLElement>(ALL)
        .forEach((el) => play(el, Math.max(0, all.indexOf(el)) * step));
    };

    const header = document.querySelector("header");
    if (header) reveal(header);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Keep observing: content mounted later in a section reveals on re-entry.
          if (entry.isIntersecting) reveal(entry.target);
        }
      },
      { threshold: 0 },
    );

    // Sections already on screen start immediately (don't wait for the
    // observer's first callback); later ones start as they scroll into view.
    const watched = new WeakSet<Element>();
    const watchSections = () =>
      document.querySelectorAll("main section, footer").forEach((section) => {
        if (watched.has(section)) return;
        watched.add(section);
        const r = section.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) reveal(section);
        observer.observe(section);
      });
    watchSections();

    // Page content can stream in after this effect runs; pick up new sections.
    const main = document.querySelector("main");
    const mutations = new MutationObserver(watchSections);
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
