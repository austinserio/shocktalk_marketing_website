import type { ReactNode } from "react";

/*
  Squarespace text-block styling for JSX children: paragraph/heading spacing,
  muted links, first/last margins trimmed. Use it whenever a block holds more
  than one paragraph or heading (bare <p>s have no margins under Tailwind's
  reset). <RichText> is the same thing for HTML strings.
*/
export function Prose({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`rte ${className}`}>{children}</div>;
}
