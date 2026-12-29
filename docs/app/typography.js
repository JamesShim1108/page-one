// Public-domain editions are often typed with straight quotes and two hyphens for a dash.
// The stored text stays exactly as the edition has it, so it can be checked word for word,
// and the page shows the marks that a printed book would.

// Words that begin with an apostrophe because letters are missing.
const CLIPPED = /^(?:tis|twas|twere|twill|em|a|cause|bout|til|till|round|neath)\b/i;

// Turns straight quotes into curly ones. The text keeps its length, so positions found in
// the stored text still fit.
export function curlQuotes(text) {
  const source = String(text ?? "");
  return source.replace(/["']/g, (mark, at) => {
    const before = source[at - 1] ?? " ";
    const after = source[at + 1] ?? " ";
    const opens = /[\s([\-–—"'“‘]/.test(before) && /[\p{L}\p{N}"'“‘(.]/u.test(after);
    if (mark === '"') return opens ? "“" : "”";
    return opens && !CLIPPED.test(source.slice(at + 1)) ? "‘" : "’";
  });
}

export const dashes = (text) =>
  text === undefined || text === null ? text : String(text).replaceAll("--", "—");

export const bookText = (text) => dashes(curlQuotes(text));
