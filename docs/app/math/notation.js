// Sets integrals, sums, and limits the way a textbook does. Authors write
//   ∫[0, 2] 3x² dx     Σ[k = 1, n] k²     lim[b → ∞] (1 − 1/b)
// in any text. Before the page shows it, the brackets become limits beside or under the
// sign, and a screen reader hears "the integral from 0 to 2 of". One observer covers
// lessons, questions, flash cards, and printed copies, so no template has to know about it.
// It also stacks fractions, raises exponents, and draws roots, which typeset.js finds.

import { hasMath, keepShortMath, mathSource, parseMath } from "./typeset.js";

const PATTERN =
  /(∫|Σ|lim)\[([^[\]]+)\]\s?|(lim) ([a-zθ] ?→ ?−?[\w.∞π]*[\w∞π][⁺⁻]?(?:\/\d+)?) /gu;
const SKIP =
  "script, style, textarea, input, select, svg, code, .math-op, .math-run, .calc-panel, .mathkeys-dock, [contenteditable], [data-plain-math]";

// The parts of a text: plain strings and { sign, low, high, spoken }.
export function parseNotation(text) {
  const parts = [];
  let offset = 0;
  for (const match of text.matchAll(PATTERN)) {
    // Older text has lim x→2 with no brackets.
    const [whole, sign = match[3], inside = match[4]] = match;
    const limits = inside.split(",").map((limit) => limit.trim());
    if (limits.length !== (sign === "lim" ? 1 : 2) || limits.some((limit) => !limit))
      continue;
    if (match.index > offset) parts.push(text.slice(offset, match.index));
    const [low, high = ""] = limits;
    const spoken =
      sign === "lim"
        ? `the limit as ${low.replace(/ ?→ ?/u, " approaches ")} of `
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

// The marks that the page draws, such as the slash of a fraction, stay in the text but are
// hidden, so a copied line and a screen reader get (x + 2)/(x − 1).
const unseen = (text) => element("visually-hidden", text);

function build(node) {
  if (typeof node === "string") return [document.createTextNode(node)];
  const inside = (nodes) => nodes.flatMap(build);
  if (node.type === "group") {
    // Parentheses grow to the height of a fraction.
    const tall = node.inside.some((part) => part.type === "fraction");
    const mark = (text) => (tall ? element("math-paren", text) : text);
    return [mark("("), ...inside(node.inside), mark(")")];
  }
  if (node.type === "power") {
    const power = element("math-power");
    power.append(unseen("^("), ...inside(node.inside), unseen(")"));
    return [power];
  }
  if (node.type === "base" || node.type === "index") {
    const base = element("math-base");
    base.append(unseen("_"), ...inside(node.inside));
    return [base];
  }
  if (node.type === "root") {
    const root = element("math-root");
    const under = element("math-root-inside");
    under.append(
      ...(node.group
        ? [unseen("("), ...inside(node.inside), unseen(")")]
        : [node.inside]),
    );
    if (node.sign === "∛") root.append(element("math-root-index", "3", true));
    const sign = element("math-root-sign");
    sign.append(unseen(node.sign));
    root.append(sign, under);
    return [root];
  }
  const fraction = element("math-fraction");
  const side = ({ group, inside: nested }) => {
    const part = element("");
    part.append(
      ...(group ? [unseen("("), ...inside(nested), unseen(")")] : inside(nested)),
    );
    return part;
  };
  fraction.append(side(node.top), unseen(node.spaced ? " / " : "/"), side(node.bottom));
  return [fraction];
}

// Pieces that touch, such as 800 and (1/2) and its exponent, stay on one line.
function typeset(text) {
  const runs = [];
  let run = [];
  const end = () => {
    if (!run.length) return;
    if (run.every((node) => typeof node === "string")) runs.push(run.join(""));
    else {
      const wrap = element(
        `math-run${mathSource(run).length > 26 ? " math-run--long" : ""}`,
      );
      wrap.append(...run.flatMap(build));
      runs.push(wrap);
    }
    run = [];
  };
  for (const node of parseMath(text)) {
    if (typeof node !== "string") {
      run.push(node);
      continue;
    }
    for (const piece of node.split(/(\s+)/u)) {
      if (!piece) continue;
      if (/^\s/u.test(piece)) {
        end();
        runs.push(piece);
      } else run.push(piece);
    }
  }
  end();
  return runs.reduce((list, piece) => {
    if (typeof piece === "string" && typeof list.at(-1) === "string")
      list[list.length - 1] += piece;
    else list.push(piece);
    return list;
  }, []);
}

const LIMITS = /(∫|Σ|lim)\[|lim [a-zθ] ?→/u;
const wanted = (text) =>
  LIMITS.test(text) || hasMath(text) || keepShortMath(text) !== text;

function setIn(root) {
  if (root.nodeType === Node.ELEMENT_NODE && root.closest(SKIP)) return;
  if (!wanted(root.textContent)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (wanted(node.data) && !node.parentElement?.closest(SKIP)) found.push(node);
  }
  for (const node of found) {
    const kept = keepShortMath(node.data);
    if (kept !== node.data) node.data = kept;
    const parts = parseNotation(node.data).flatMap((part) =>
      typeof part === "string"
        ? hasMath(part)
          ? typeset(part)
          : [part]
        : [operator(part)],
    );
    if (parts.some((part) => typeof part !== "string")) node.replaceWith(...parts);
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
