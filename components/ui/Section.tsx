import type { CSSProperties, ReactNode } from "react";

export type SectionHeight = "small" | "medium" | "large" | "auto";
export type SectionPadding = "sm" | "md" | "lg" | "xl" | "edge" | "none";

/* Squarespace section heights: small 33vh, medium 66vh, large 100vh */
const MIN_HEIGHT: Record<SectionHeight, string> = {
  small: "min-h-[33vh]",
  medium: "min-h-[66vh]",
  large: "min-h-screen",
  auto: "",
};

/* Vertical padding defaults to the height's Squarespace padding */
const DEFAULT_PADDING: Record<SectionHeight, SectionPadding> = {
  small: "sm",
  medium: "md",
  large: "lg",
  auto: "none",
};

const PADDING: Record<SectionPadding, string> = {
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
  xl: "py-section-xl",
  edge: "py-edge",
  none: "",
};

const PADDING_TOP: Record<SectionPadding, string> = {
  sm: "pt-section-sm",
  md: "pt-section-md",
  lg: "pt-section-lg",
  xl: "pt-section-xl",
  edge: "pt-edge",
  none: "pt-0",
};

const PADDING_BOTTOM: Record<SectionPadding, string> = {
  sm: "pb-section-sm",
  md: "pb-section-md",
  lg: "pb-section-lg",
  xl: "pb-section-xl",
  edge: "pb-edge",
  none: "pb-0",
};

type Props = {
  children: ReactNode;
  /** min-height preset; also picks the default vertical padding */
  height?: SectionHeight;
  /** vertical padding of the content wrapper (vmax-based like Squarespace) */
  padding?: SectionPadding;
  /** override just the top / bottom padding */
  paddingTop?: SectionPadding;
  paddingBottom?: SectionPadding;
  /** first section on the page: clears the absolutely positioned header */
  first?: boolean;
  /** add the site gutter (3vw desktop / 6vw phone) left and right */
  inset?: boolean;
  /** vertical alignment of the content inside the min-height */
  align?: "center" | "end";
  /** full-bleed background layer (video, image…) rendered behind the content */
  background?: ReactNode;
  as?: "section" | "footer";
  id?: string;
  className?: string;
  style?: CSSProperties;
  wrapClassName?: string;
  wrapStyle?: CSSProperties;
};

/*
  A Squarespace page section: black background, optional background media, and a
  full-width content wrapper with section padding. Every page is a stack of these.
*/
export function Section({
  children,
  height = "auto",
  padding,
  paddingTop,
  paddingBottom,
  first,
  inset,
  align = "center",
  background,
  as: Tag = "section",
  id,
  className = "",
  style,
  wrapClassName = "",
  wrapStyle,
}: Props) {
  const base = padding ?? DEFAULT_PADDING[height];
  const pad =
    paddingTop || paddingBottom
      ? `${PADDING_TOP[paddingTop ?? base]} ${PADDING_BOTTOM[paddingBottom ?? base]}`
      : PADDING[base];
  return (
    <Tag
      id={id}
      className={[
        "section",
        MIN_HEIGHT[height],
        first ? "pt-header" : "",
        align === "end" ? "items-end" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      {background && <div className="section-bg">{background}</div>}
      <div
        className={[
          "section__wrap",
          pad,
          inset ? "px-gutter" : "",
          wrapClassName,
        ]
          .filter(Boolean)
          .join(" ")}
        style={wrapStyle}
      >
        {children}
      </div>
    </Tag>
  );
}
