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
  Keep these selectors in sync with the matching rules in globals.css.
*/
export const REVEAL_SELECTOR = [
  "[data-reveal]",
  "main h1",
  "main h2",
  "main h3",
  "footer h3",
  "main p:not(.accordion-desc p)",
  "main h4",
  "footer p",
].join(",");

export function SiteAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const all = [...document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)];
    const step = all.length ? 0.6 / all.length : 0;
    all.forEach((el, i) => {
      if (!el.hasAttribute("data-in")) {
        el.style.transitionDelay = `${(i * step).toFixed(4)}s`;
      }
    });

    const reveal = (root: Element) => {
      root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        el.setAttribute("data-in", "");
      });
      if (root instanceof HTMLElement && root.matches(REVEAL_SELECTOR)) {
        root.setAttribute("data-in", "");
      }
    };

    const header = document.querySelector("header");
    if (header) reveal(header);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0 },
    );
    document
      .querySelectorAll("main section, footer")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
