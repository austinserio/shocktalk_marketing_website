import type { ReactNode } from "react";

const SIZE = {
  2: "font-display text-h2",
  3: "font-display text-h3",
  4: "font-display text-h4",
} as const;

/*
  Display heading (futura-pt on live; calibrated Jost here). `level` picks the
  site style; `as` overrides the tag when the semantics differ from the look.
*/
export function Heading({
  level,
  as,
  className = "",
  children,
}: {
  level: 2 | 3 | 4;
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  className?: string;
  children: ReactNode;
}) {
  const Tag = as ?? (`h${level}` as const);
  return <Tag className={`m-0 ${SIZE[level]} ${className}`}>{children}</Tag>;
}
