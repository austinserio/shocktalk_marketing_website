import type { ReactNode } from "react";

/*
  A MacBook drawn in CSS around whatever you pass as children (usually a
  <PortalPreview>). Illustration only: no screenshots of the live portal.
  `label` is the accessible description of what the screen shows.
*/
export function MacbookFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="macbook" role="img" aria-label={label}>
      <div className="macbook__lid">
        <span className="macbook__camera" />
        <div className="macbook__screen">{children}</div>
      </div>
      <div className="macbook__base" />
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
