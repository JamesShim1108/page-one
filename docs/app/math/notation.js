// Sets integrals, sums, and limits the way a textbook does. Authors write
//   ∫[0, 2] 3x² dx     Σ[k = 1, n] k²     lim[b → ∞] (1 − 1/b)
// in any text. Before the page shows it, the brackets become limits beside or under the
// sign, and a screen reader hears "the integral from 0 to 2 of". One observer covers
// lessons, questions, flash cards, and printed copies, so no template has to know about it.

const PATTERN = /(∫|Σ|lim)\[([^[\]]+)\]\s?/gu;
const SKIP = "script, style, textarea, input, svg, .math-op, [contenteditable]";

// The parts of a text: plain strings and { sign, low, high, spoken }.
export function parseNotation(text) {
  const parts = [];
  let offset = 0;
  for (const match of text.matchAll(PATTERN)) {
    const [whole, sign, inside] = match;
    const limits = inside.split(",").map((limit) => limit.trim());
    if (limits.length !== (sign === "lim" ? 1 : 2) || limits.some((limit) => !limit))
      continue;
    if (match.index > offset) parts.push(text.slice(offset, match.index));
    const [low, high = ""] = limits;
    const spoken =
      sign === "lim"
        ? `the limit as ${low.replace("→", "approaches")} of `
        : `the ${sign === "∫" ? "integral" : "sum"} from ${low.replace("=", "equals")} to ${high} of `;
    parts.push({ sign, low, high, spoken });
    offset = match.index + whole.length;
  }
  if (offset < text.length) parts.push(text.slice(offset));
  return parts;
}

// A tag of its own keeps rules such as ".question span" from restyling the pieces.
function element(className, text, hidden = false) {
  const node = document.createElement("math-part");
  node.className = className;
  if (text) node.textContent = text;
  if (hidden) node.setAttribute("aria-hidden", "true");
  return node;
}

function operator({ sign, low, high, spoken }) {
  const kind = { "∫": "integral", Σ: "sum", lim: "limit" }[sign];
  const wrap = element(`math-op math-op--${kind}`);
  const drawn = element("math-op-drawn", "", true);
  const limits = element("math-op-limits");
  if (kind === "integral") {
    limits.append(element("", high), element("", low));
    drawn.append(element("math-op-sign", sign), limits);
  } else {
    if (high) drawn.append(element("math-op-small", high));
    drawn.append(element("math-op-sign", sign), element("math-op-small", low));
  }
  wrap.append(element("visually-hidden", spoken), drawn);
  return wrap;
}

function setIn(root) {
  if (root.nodeType === Node.ELEMENT_NODE && root.closest(SKIP)) return;
  if (!/(∫|Σ|lim)\[/u.test(root.textContent)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (/(∫|Σ|lim)\[/u.test(node.data) && !node.parentElement?.closest(SKIP))
      found.push(node);
  }
  for (const node of found) {
    const parts = parseNotation(node.data);
    if (parts.some((part) => typeof part !== "string"))
      node.replaceWith(
        ...parts.map((part) => (typeof part === "string" ? part : operator(part))),
      );
  }
}

export function installNotation(root = document.body) {
  setIn(root);
  new MutationObserver((changes) => {
    for (const change of changes)
      for (const node of change.addedNodes)
        if (node.isConnected)
          setIn(node.nodeType === Node.TEXT_NODE ? node.parentElement : node);
  }).observe(root, { childList: true, subtree: true });
}
