const MAX_LENGTH = 80;

// The first line's text up to its first period (a period counts only at the
// end of a word, so "3.5mm" is not cut). Over 80 characters it ends in "…".
export function firstSentence(caption: string | undefined): string | null {
  const firstLine = caption?.split("\n").find((line) => line.trim() !== "")?.trim();
  if (!firstLine) return null;
  const sentence = firstLine.match(/^.*?\.(?=\s|$)/)?.[0] ?? firstLine;
  const chars = Array.from(sentence);
  return chars.length > MAX_LENGTH ? `${chars.slice(0, MAX_LENGTH - 1).join("").trimEnd()}…` : sentence;
}
