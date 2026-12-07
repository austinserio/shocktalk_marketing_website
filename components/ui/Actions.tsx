import type { ReactNode } from "react";

/*
  A button (or buttons) that sits under a Prose block in the same column.
  Gives the button clear breathing room (2.5rem) from the text above it, so
  it never looks squished against the last paragraph. Use this instead of a
  separate flush="top" Block, which leaves only the 17px block padding.
*/
export function Actions({ children }: { children: ReactNode }) {
  return (
    <div className="actions" data-reveal="slide">
      {children}
    </div>
  );
}
