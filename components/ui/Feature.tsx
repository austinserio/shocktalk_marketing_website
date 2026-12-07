import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { ReactNode } from "react";
import { IconDisc } from "./IconDisc";
import { Prose } from "./Prose";

/*
  One feature in a feature grid: gold icon disc, then an h4 title, then one or
  two short sentences. The spacing is built in (icon → title 1.25rem), so a
  grid of these reads as icon / title / text, not as icons glued to headings.
  Put each in <Block span={6}> (2 × 2) or <Block span={4}> (3 across); at most
  four per grid.
*/
export function Feature({
  icon,
  title,
  children,
}: {
  icon: IconDefinition;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="feature">
      <IconDisc icon={icon} />
      <Prose>
        <h4>{title}</h4>
        {children}
      </Prose>
    </div>
  );
}
