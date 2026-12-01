/**
 * Headline in two voices: the first part in the sans face, the second in the
 * italic serif. Content marks the break with "|"; without a mark the break is
 * after the first sentence or colon.
 */
export function splitHeadline(text: string): [string, string] {
  const mark = text.indexOf("|");
  if (mark >= 0) return [text.slice(0, mark).trim(), text.slice(mark + 1).trim()];
  const match = text.match(/^(.+?[.:?!])\s+(.+)$/);
  return match ? [match[1], match[2]] : [text, ""];
}

/** The headline as plain text, for metadata and images. */
export function plainHeadline(text: string): string {
  return text.replace("|", " ").replace(/\s+/g, " ").trim();
}

export function Headline({ text, stacked = false }: { text: string; stacked?: boolean }) {
  const [main, accent] = splitHeadline(text);
  if (!accent) return <>{main}</>;
  return (
    <>
      <span className={stacked ? "block" : undefined}>{main}</span>{" "}
      <span className={`accent-serif ${stacked ? "block" : ""}`}>{accent}</span>
    </>
  );
}
