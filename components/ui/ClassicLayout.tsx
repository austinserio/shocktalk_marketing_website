import type { ReactNode } from "react";

/*
  Squarespace "classic" layout: a 12-column grid with 17px block gutters inside a
  content width of narrow (50%), medium (75%) or wide (100%). Columns stack
  below 768px. Use it inside <Section inset>.
*/

const WIDTH = { narrow: "50%", medium: "75%", wide: "100%" } as const;

const SPAN: Record<number, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
  8: "md:col-span-8",
  9: "md:col-span-9",
  10: "md:col-span-10",
  11: "md:col-span-11",
  12: "md:col-span-12",
};

const START: Record<number, string> = {
  1: "md:col-start-1",
  2: "md:col-start-2",
  3: "md:col-start-3",
  4: "md:col-start-4",
  5: "md:col-start-5",
  6: "md:col-start-6",
  7: "md:col-start-7",
  8: "md:col-start-8",
  9: "md:col-start-9",
  10: "md:col-start-10",
  11: "md:col-start-11",
  12: "md:col-start-12",
};

/*
  Blocks carry 17px padding. On desktop Squarespace drops the top padding of the
  first row ("top") or both vertical paddings of a single-row layout ("y").
*/
const FLUSH = {
  none: "",
  top: "md:pt-0",
  bottom: "md:pb-0",
  y: "md:py-0",
} as const;

type Flush = keyof typeof FLUSH;

export function ClassicLayout({
  width = "wide",
  align = "center",
  children,
}: {
  width?: keyof typeof WIDTH;
  align?: "left" | "center";
  children: ReactNode;
}) {
  return (
    <div
      className={`layout-width ${align === "center" ? "mx-auto" : ""}`}
      style={{ "--layout-w": WIDTH[width] } as React.CSSProperties}
    >
      <div className="-mx-classic grid grid-cols-1 md:grid-cols-12 md:items-start">
        {children}
      </div>
    </div>
  );
}

type BlockProps = {
  /** desktop column span (1–12) */
  span?: number;
  /** desktop column start (1–12) */
  start?: number;
  flush?: Flush;
  className?: string;
  children?: ReactNode;
  id?: string;
};

export function Block({
  span = 12,
  start,
  flush = "none",
  className = "",
  children,
  id,
}: BlockProps) {
  return (
    <div
      id={id}
      className={[
        "p-classic",
        SPAN[span],
        start ? START[start] : "",
        FLUSH[flush],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

/* Squarespace spacer block: 34px tall, hidden on phones. */
export function Spacer({
  span = 12,
  start,
  flush = "none",
}: Omit<BlockProps, "children" | "className" | "id">) {
  return (
    <div
      aria-hidden
      className={[
        "hidden p-classic md:block",
        SPAN[span],
        start ? START[start] : "",
        FLUSH[flush],
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="h-[34px]" />
    </div>
  );
}
