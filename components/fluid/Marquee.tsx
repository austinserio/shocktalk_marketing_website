"use client";

import { useEffect, useRef } from "react";

/* Squarespace scrolling-text block: moves right at ~60px/s, 3em between items. */
const SPEED = 60;
const COPIES = 8;

export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const half = el.scrollWidth / 2;
      el.style.animationDuration = `${half / SPEED}s`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sequence = Array.from({ length: COPIES }, () => items).flat();

  return (
    <div className="overflow-hidden bg-black" style={{ padding: "1% 0" }}>
      <div
        ref={track}
        className="flex w-max whitespace-nowrap"
        style={{ animation: "marquee-right 60s linear infinite" }}
        aria-hidden
      >
        {sequence.map((text, i) => (
          <p
            key={i}
            className="m-0 mr-[3em] shrink-0 text-large leading-[1.4]"
          >
            {text}
          </p>
        ))}
      </div>
      <span className="sr-only">{items.join(". ")}</span>
    </div>
  );
}
