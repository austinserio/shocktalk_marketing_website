import Image from "next/image";
import type { ReactNode } from "react";

/*
  A MacBook Pro 14 around whatever you pass as children (usually a <PortalPreview>).

  The frame is public/images/devices/macbook-pro-14.png, exported from "Realistic
  MacBook Pro 14 mockup" by Alexander Greene (Figma Community), with the display
  cut out to transparent and the notch kept. The children sit behind it in the
  display area, which in the 1216 × 735 frame is at 124.5, 18 and 967 × 628
  (the percentages in .macbook__screen). `label` describes what the screen shows.

  Prefer `screenshot`: a real, approved provider-portal screenshot from the capture
  library (public/images/screens/laptop/<id>.png, 1512 × 982 @2x, the display's
  exact shape). Children (e.g. <PortalPreview>) are the fallback when no approved
  screenshot shows the feature.
*/
export function MacbookFrame({
  label,
  screenshot,
  children,
  priority = false,
}: {
  label: string;
  /** Path of an approved portal screenshot, e.g. "/images/screens/laptop/portal-groups.png". */
  screenshot?: string;
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <figure className="macbook" role="img" aria-label={label}>
      <div className="macbook__screen">
        {screenshot ? (
          <Image
            className="macbook__shot"
            src={screenshot}
            alt=""
            fill
            sizes="(min-width: 768px) 60vw, 76vw"
            priority={priority}
          />
        ) : (
          children
        )}
      </div>
      <Image
        className="macbook__frame"
        src="/images/devices/macbook-pro-14.png"
        alt=""
        width={1216}
        height={735}
        sizes="(min-width: 768px) 75vw, 94vw"
        priority={priority}
      />
    </figure>
  );
}

/*
  A browser-style window (three window controls on a dark bar) for a single feature view.

  Prefer `screenshot`: an approved provider-portal screenshot from the capture library
  (public/images/screens/laptop/<id>.png, 3024 × 1964, i.e. 1512 × 982 @2x). It fills the
  window below the bar. `aspect` sets the screen area's shape; a wider shape than the shot
  crops it, keeping the part named by `focus` in view, so a spotlight can show the part of
  the page that matters instead of an empty bottom half. Children (e.g. <PortalPreview>)
  are the fallback when no approved screenshot shows that area of the product.

  Use it for spotlights, and MacbookFrame for the page's hero: the laptop leads, the window
  is the lighter, second-level frame.
*/
export function WindowFrame({
  label,
  screenshot,
  aspect = "1512 / 982",
  focus = "left top",
  children,
}: {
  label: string;
  /** Path of an approved portal screenshot, e.g. "/images/screens/laptop/portal-surveys.png". */
  screenshot?: string;
  /** Shape of the screen area (CSS aspect-ratio). "1512 / 982" shows the whole screenshot. */
  aspect?: string;
  /** What stays in view when `aspect` crops the screenshot (CSS object-position). */
  focus?: string;
  children?: ReactNode;
}) {
  return (
    <figure className="window" role="img" aria-label={label}>
      <div className="window__bar">
        <i />
        <i />
        <i />
      </div>
      {screenshot ? (
        <div className="window__screen" style={{ aspectRatio: aspect }}>
          <Image
            className="window__shot"
            src={screenshot}
            alt=""
            fill
            sizes="(min-width: 768px) 55vw, 92vw"
            style={{ objectPosition: focus }}
          />
        </div>
      ) : (
        children
      )}
    </figure>
  );
}
