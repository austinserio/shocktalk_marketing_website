import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export type ButtonSize = "small" | "medium" | "large" | "header";

/*
  Squarespace primary button (accent pill).
  - small:  list-section buttons (shrinks with the viewport)
  - medium: 16px, image/Fluid Engine blocks
  - large:  classic button blocks (grows with the viewport)
  - header: the "download" button in the header (display font)
  `fill` stretches it over a Fluid Engine cell. External links open in a new tab.
*/
export function Button({
  href,
  size = "medium",
  fill,
  className = "",
  style,
  children,
}: {
  href: string;
  size?: ButtonSize;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const classes = ["btn", `btn--${size}`, fill ? "btn--fill" : "", className]
    .filter(Boolean)
    .join(" ");

  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={style}>
      {children}
    </Link>
  );
}
