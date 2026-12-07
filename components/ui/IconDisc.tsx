import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

/*
  A Font Awesome Solid glyph on the provider portal's gold disc: the same
  56px round, top-to-bottom gold gradient and white 26px glyph the portal uses
  for group and event icons (provider_portal GroupHeroIconPicker / EventNew),
  so marketing pages and the product look like one thing.

  Icons come from @fortawesome/free-solid-svg-icons (Font Awesome Free, icons
  CC BY 4.0) and render as inline SVG: no icon font, no CDN.
  Use one per feature, beside or above its title; keep them decorative.
*/
export function IconDisc({
  icon,
  size = "md",
}: {
  icon: IconDefinition;
  size?: "sm" | "md";
}) {
  const [width, height, , , path] = icon.icon;
  return (
    <span className={`icon-disc icon-disc--${size}`} aria-hidden>
      <svg viewBox={`0 0 ${width} ${height}`} focusable="false">
        {(Array.isArray(path) ? path : [path]).map((d, i) => (
          <path key={i} d={d} fill="currentColor" />
        ))}
      </svg>
    </span>
  );
}
