"use client";

import { useState } from "react";

/* Squarespace accordion block: 1px white dividers, 20px row padding, plus icon. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="m-0 list-none p-0" data-reveal="slide">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q}>
            {i === 0 && <div className="accordion-divider" />}
            <p className="m-0">
              <button
                type="button"
                className="accordion-btn"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="accordion-title">{item.q}</span>
                <span className="accordion-plus" data-open={isOpen} aria-hidden />
              </button>
            </p>
            {isOpen && (
              <div
                className="accordion-desc rte"
                dangerouslySetInnerHTML={{ __html: item.a }}
              />
            )}
            <div className="accordion-divider" />
          </li>
        );
      })}
    </ul>
  );
}
