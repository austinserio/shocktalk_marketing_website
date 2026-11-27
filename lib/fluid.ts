/*
  Squarespace Fluid Engine section model + a typed builder for writing new ones.

  Grid: 24 content columns on desktop (≥768px), 8 on phones, 11px gaps, plus a
  gutter column on each side. Desktop rows are `container width × 0.0215` tall
  (≈29px at 1440px wide); phone rows are 24px. Rows grow when content needs more.

  Pages copied from the live site keep the raw area strings in content/fluid/*.json.
  New sections should use `fluidSection` + `place` below.
*/

export type Align = "start" | "center" | "end";

export type FluidContent =
  | { kind: "text"; html: string }
  | {
      kind: "image";
      src: string;
      alt: string;
      /** contain = whole image inside the cell; cover = fill and crop */
      fit: "contain" | "cover";
      pos: "left" | "center" | "right";
    }
  | { kind: "button"; text: string; href: string; size: "small" | "medium" | "large" }
  | { kind: "accordion"; items: { q: string; a: string }[] }
  | { kind: "marquee"; items: string[] }
  | { kind: "form" };

/** Raw placement, Squarespace CSS: `grid-area` strings + z-index + vertical alignment */
export type FluidPlacement = {
  m: string;
  d: string;
  mz: number;
  dz: number;
  mjc: string;
  djc: string;
};

export type FluidBlock = FluidPlacement & FluidContent;

export type FluidSectionData = {
  /** small 33vh / medium 66vh / large 100vh min-height; custom uses padY/minHeight */
  height: "small" | "medium" | "large" | "custom";
  /** custom sections only: vertical padding in section units (vmax) */
  padY?: number;
  /** custom sections only: CSS min-height */
  minHeight?: string;
  mRows: number;
  dRows: number;
  blocks: FluidBlock[];
};

/* ---------- Builder ---------- */

/**
 * A cell on the grid. `col` is 1-based over the content columns
 * (1–24 desktop, 1–8 mobile); `row` is 1-based. `bleed` spans gutter to gutter.
 */
export type Cell = {
  row: number;
  col?: number;
  rows?: number;
  cols?: number;
  z?: number;
  /** vertical alignment of the content inside the cell */
  align?: Align;
  bleed?: boolean;
};

const JC: Record<Align, string> = { start: "flex-start", center: "center", end: "flex-end" };

function toArea(cell: Cell, columns: number): string {
  const rows = cell.rows ?? 1;
  if (cell.bleed) return `${cell.row}/1/${cell.row + rows}/${columns + 3}`;
  const col = cell.col ?? 1;
  const cols = cell.cols ?? 1;
  if (col < 1 || col + cols - 1 > columns) {
    throw new Error(`Cell columns ${col}–${col + cols - 1} fall outside 1–${columns}`);
  }
  return `${cell.row}/${col + 1}/${cell.row + rows}/${col + 1 + cols}`;
}

/** Place content on the desktop (24-col) and mobile (8-col) grids. */
export function place(
  content: FluidContent,
  at: { desktop: Cell; mobile: Cell },
): FluidBlock {
  return {
    ...content,
    d: toArea(at.desktop, 24),
    m: toArea(at.mobile, 8),
    dz: at.desktop.z ?? 1,
    mz: at.mobile.z ?? 1,
    djc: JC[at.desktop.align ?? "start"],
    mjc: JC[at.mobile.align ?? "start"],
  };
}

function rowsUsed(blocks: FluidBlock[], key: "m" | "d") {
  return Math.max(1, ...blocks.map((b) => Number(b[key].split("/")[2]) - 1));
}

/** Build a section; row counts default to the last row any block uses. */
export function fluidSection(opts: {
  height: FluidSectionData["height"];
  blocks: FluidBlock[];
  padY?: number;
  minHeight?: string;
  rows?: { mobile?: number; desktop?: number };
}): FluidSectionData {
  return {
    height: opts.height,
    padY: opts.padY,
    minHeight: opts.minHeight,
    blocks: opts.blocks,
    mRows: opts.rows?.mobile ?? rowsUsed(opts.blocks, "m"),
    dRows: opts.rows?.desktop ?? rowsUsed(opts.blocks, "d"),
  };
}

/* Content helpers */
export const text = (html: string): FluidContent => ({ kind: "text", html });
export const image = (
  src: string,
  alt: string,
  opts: { fit?: "contain" | "cover"; pos?: "left" | "center" | "right" } = {},
): FluidContent => ({ kind: "image", src, alt, fit: opts.fit ?? "contain", pos: opts.pos ?? "center" });
export const button = (
  label: string,
  href: string,
  size: "small" | "medium" | "large" = "medium",
): FluidContent => ({ kind: "button", text: label, href, size });
export const accordion = (items: { q: string; a: string }[]): FluidContent => ({
  kind: "accordion",
  items,
});
export const marquee = (items: string[]): FluidContent => ({ kind: "marquee", items });
