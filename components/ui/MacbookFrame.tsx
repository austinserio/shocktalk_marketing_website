import Image from "next/image";
import type { ReactNode } from "react";

/*
  A MacBook Pro 14 around whatever you pass as children (usually a <PortalPreview>).

  The frame is public/images/devices/macbook-pro-14.png, exported from "Realistic
  MacBook Pro 14 mockup" by Alexander Greene (Figma Community), with the display
  cut out to transparent and the notch kept. The children sit behind it in the
  display area, which in the 1216 × 735 frame is at 124.5, 18 and 967 × 628
  (the percentages in .macbook__screen). `label` describes what the screen shows.
*/
export function MacbookFrame({
  label,
  children,
  priority = false,
}: {
  label: string;
  children: ReactNode;
  priority?: boolean;
}) {
  return (
    <figure className="macbook" role="img" aria-label={label}>
      <div className="macbook__screen">{children}</div>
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

/* A browser-style window for a single feature preview. */
export function WindowFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="window" role="img" aria-label={label}>
      <div className="window__bar">
        <i />
        <i />
        <i />
      </div>
      {children}
    </figure>
  );
}
