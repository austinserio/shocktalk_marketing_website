import type { ReactNode } from "react";

/*
  Opt an element into the scroll-in animation (components/SiteAnimations.tsx).
  Headings, paragraphs and h4s in <main> already animate; wrap anything else —
  images, buttons in classic blocks — in <Reveal>. ImageCard's `action` button
  is intentionally static, as on the live site.
*/
export function Reveal({
  as = "slide",
  className,
  children,
}: {
  as?: "slide" | "fade";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-reveal={as} className={className}>
      {children}
    </div>
  );
}
