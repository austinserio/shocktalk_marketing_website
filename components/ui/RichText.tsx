/*
  Rich text styled like Squarespace text blocks (.rte in globals.css):
  p/h2/h3/h4 spacing, `sqsrte-large` / `sqsrte-small` paragraph classes,
  `data-indent="1|2"` indents and muted underlined links.
  Only pass trusted, first-party HTML (content/*.json).
*/
export function RichText({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={`rte ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
