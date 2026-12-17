const MAX_LENGTH = 80;

// The first line's text up to its first period (a period counts only at the
// end of a word, so "3.5mm" is not cut). Over 80 characters it is cut at the
// last space that keeps it within 80 including "…", or hard-cut when there
// is no space, and ends in "…".
export function firstSentence(caption: string | undefined): string | null {
  const firstLine = caption?.split("\n").find((line) => line.trim() !== "")?.trim();
  if (!firstLine) return null;
  const sentence = firstLine.match(/^.*?\.(?=\s|$)/)?.[0] ?? firstLine;
  const chars = Array.from(sentence);
  if (chars.length <= MAX_LENGTH) return sentence;
  const head = chars.slice(0, MAX_LENGTH - 1);
  const lastSpace = head.lastIndexOf(" ");
  const cut = lastSpace > 0 && chars[MAX_LENGTH - 1] !== " " ? head.slice(0, lastSpace) : head;
  return `${cut.join("").trimEnd()}…`;
}
