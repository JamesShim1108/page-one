// Finds the fractions, exponents, and roots in a line of plain text, so that the page can
// set them the way a textbook does. Authors keep writing (x + 2)/(x − 1), e^(2x), and
// √(x + 1). When a line could be read in two ways, as sin x/2 can, it is left alone.
//
// parseMath(text) returns a tree. Every character of the text is in it exactly once, in
// order, so copying, searching, and screen readers still get the original line.
//   "text"                          plain text
//   { type: "group", inside }       (inside)
//   { type: "power", inside }       ^(inside)
//   { type: "root", sign, inside, group }
//   { type: "base", inside }        the _a of log_a
//   { type: "index", inside }       the _y of v_y, or the _net of F_net
//   { type: "fraction", top, bottom }
// A factorial sign is plain text, but it stays with the number or group before it.

const FUNCTION = "arcsin|arccos|arctan|sin|cos|tan|sec|csc|cot|ln|log|exp";
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵗᵏ⁽⁾";
const SUBSCRIPT = "₀₁₂₃₄₅₆₇₈₉₊₋ₐₑᵢₙₖₘₓₜ";
const ATOM = new RegExp(
  `[A-Za-zα-ωΑ-Ω][A-Za-zα-ωΑ-Ω]*[${SUBSCRIPT}]*[′″‴]*[${SUPERSCRIPT}]*|\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?[${SUPERSCRIPT}]*|\\.\\d+|[${SUPERSCRIPT}]+`,
  "uy",
);
const UNIT = /^(?:s|m|cm|mm|km|L|mL|mol|g|kg|h|min|yr|K|N|J|ha|mi)[²³]?$/;
const CALLED = new RegExp(
  `^(?:[fghFGHPNTRCESVQ][′″‴]*|(?:${FUNCTION})[${SUPERSCRIPT}]*)$`,
  "u",
);
const WIDEST = 44;

// In μ_kF_N, the k ends where the capital F begins.
const INDEX = /^_([a-z]{1,9}(?![a-z\d_])|[A-Z](?![A-Za-z\d_]))/;
// One letter, as in v_y, or a letter after others that touch it, as in mv_y and ΔU_g.
const isSymbol = (item) =>
  item?.type === "atom" &&
  /^[A-Za-zα-ωΑ-Ω]{1,3}$/u.test(item.text) &&
  item.text !== "log";

// Splits a line into atoms (numbers and names), groups, powers, roots, and other marks.
function scan(text) {
  const items = [];
  let at = 0;
  const close = (from) => {
    let depth = 0;
    for (let index = from; index < text.length; index += 1) {
      if (text[index] === "(") depth += 1;
      else if (text[index] === ")" && (depth -= 1) === 0) return index;
    }
    return -1;
  };
  while (at < text.length) {
    const start = at;
    const mark = text[at];
    const end = mark === "(" ? close(at) : text[at + 1] === "(" ? close(at + 1) : -1;
    if (mark === "(" && end > 0) {
      items.push({ type: "group", inside: text.slice(at + 1, end) });
      at = end + 1;
    } else if (mark === "^" && end > 0) {
      items.push({ type: "power", inside: text.slice(at + 2, end) });
      at = end + 1;
    } else if (
      mark === "_" &&
      items.at(-1)?.text === "log" &&
      /[a-z\d]/i.test(text[at + 1] ?? "")
    ) {
      items.push({ type: "base", inside: text[at + 1] });
      at += 2;
    } else if (mark === "_" && isSymbol(items.at(-1)) && INDEX.test(text.slice(at))) {
      const [, inside] = INDEX.exec(text.slice(at));
      items.push({ type: "index", inside });
      at += 1 + inside.length;
    } else if (
      mark === "!" &&
      (items.at(-1)?.type === "group" || /^(?:\d+|[a-z])$/.test(items.at(-1)?.text ?? ""))
    ) {
      // n! and (2n + 1)! belong to the fraction that they are in.
      items.push({ type: "factorial", text: mark });
      at += 1;
    } else if (mark === "√" || mark === "∛") {
      if (end > 0) {
        items.push({
          type: "root",
          sign: mark,
          inside: text.slice(at + 2, end),
          group: true,
        });
        at = end + 1;
      } else {
        const [inside] = /^(?:\d+(?:\.\d+)?|[a-zA-Zπ])/u.exec(text.slice(at + 1)) ?? [""];
        items.push(
          inside ? { type: "root", sign: mark, inside } : { type: "mark", text: mark },
        );
        at += 1 + inside.length;
      }
    } else {
      ATOM.lastIndex = at;
      const [atom] = ATOM.exec(text) ?? [];
      items.push(atom ? { type: "atom", text: atom } : { type: "mark", text: mark });
      at += (atom ?? mark).length;
    }
    items.at(-1).source = text.slice(start, at);
  }
  return items;
}

const isSpace = (item) => item?.type === "mark" && /\s/u.test(item.text);
const isFunction = (item) =>
  item?.type === "base" ||
  (item?.type === "atom" &&
    new RegExp(`^(?:${FUNCTION})[${SUPERSCRIPT}${SUBSCRIPT}]*$`, "u").test(item.text));
// GMm/r² is a product of three symbols, not a word.
const isWord = (item) =>
  item?.type === "atom" &&
  /^(?!GMm$|mgh$)[A-Za-z]{3,}$/.test(item.text) &&
  !isFunction(item);
const sourceOf = (items) => items.map((item) => item.source).join("");

// The run of items that touch each other just before the slash.
function topOf(items, slash) {
  let from = slash;
  while (from > 0 && items[from - 1].type !== "mark") from -= 1;
  if (from === slash) return null;
  // The power in |x − a|³/3! belongs to everything between the bars.
  if (items[from - 1]?.text === "|" && SUPERSCRIPT.includes(items[from].source[0])) {
    from -= 2;
    while (from >= 0 && items[from].text !== "|") from -= 1;
    if (from < 0) return null;
    while (from > 0 && items[from - 1].type !== "mark") from -= 1;
  }
  // sin x/2 could be (sin x)/2 or sin(x/2).
  if (isSpace(items[from - 1]) && isFunction(items[from - 2])) return null;
  if (items[from - 1]?.text === "/" || items[from - 1]?.text === "_") return null;
  return items.slice(from, slash);
}

function bottomOf(items, slash) {
  const first = items[slash + 1];
  if (!first || ["mark", "power", "base", "index"].includes(first.type)) return null;
  let to = slash + 2;
  // 1/ln 2 has only one reading.
  if (isFunction(first) && isSpace(items[to]) && items[to + 1]?.type === "atom") to += 2;
  while (items[to] && items[to].type !== "mark") {
    const last = items[to - 1];
    const next = items[to];
    const joins =
      next.type === "power" ||
      next.type === "base" ||
      next.type === "index" ||
      next.type === "factorial" ||
      (last.type === "group" &&
        next.type === "atom" &&
        SUPERSCRIPT.includes(next.text[0])) ||
      (next.type === "group" && last.type === "atom" && CALLED.test(last.text)) ||
      (last.type === "atom" &&
        /^\d/.test(last.text) &&
        (next.text === "π" || next.type === "root"));
    // 1/2(x + 1) could mean two things.
    if (!joins) return null;
    to += 1;
  }
  if (items[to]?.text === "/") return null;
  return items.slice(slash + 1, to);
}

// Directions for typing an answer, such as "enter 7/2", show the slash that you type. The
// PSAT 8/9 is the name of a test.
const isTyped = (items, slash, top) =>
  /(?:such as|type|enter|PSAT)\s$/iu.test(sourceOf(items.slice(0, slash - top.length)));

function isFraction(top, bottom) {
  if (!top || !bottom || [...top, ...bottom].some(isWord)) return false;
  const over = sourceOf(top);
  const under = sourceOf(bottom);
  if (Math.max(over.length, under.length) > WIDEST) return false;
  if (/^(?:9\/11|24\/7)$/.test(`${over}/${under}`)) return false;
  if (/^d²?[a-zA-Zθ]?$/u.test(over) && /^d[a-zA-Zθ]²?$/u.test(under)) return true;
  // Units such as m/s and g/mol, and pairs of letters such as A/B, keep their slash.
  if (/^k?J$/.test(over) && /^\((?:mol|g)·/.test(under)) return false;
  const letters = (part) => /^[A-Za-z]+$/.test(part);
  return !(letters(over) && (letters(under) || UNIT.test(under)));
}

const isMathOnly = (item) =>
  ["group", "power", "root"].includes(item.type) ||
  /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/u.test(item.text ?? "");

const bare = (items) =>
  items.length === 1 && items[0].type === "group" ? items[0].inside : null;

export function parseMath(text, { flat = false } = {}) {
  const items = scan(text);
  const nodes = [];
  const add = (node) => {
    if (typeof node === "string" && typeof nodes.at(-1) === "string")
      nodes[nodes.length - 1] += node;
    else if (node !== "") nodes.push(node);
  };
  const addItem = (item) => {
    if (["atom", "mark", "factorial"].includes(item.type)) return add(item.text);
    const inside = parseMath(item.inside, { flat: flat || item.type === "power" });
    if (item.type !== "group") return add({ ...item, source: undefined, inside });
    // A group with nothing to set inside it is only text.
    if (inside.every((node) => typeof node === "string")) return add(item.source);
    return add({ type: "group", inside });
  };
  const side = (part) => {
    const inner = bare(part);
    return {
      group: inner !== null,
      inside: parseMath(inner ?? sourceOf(part), { flat: true }),
    };
  };
  const pending = [];
  const flush = () => pending.splice(0).forEach(addItem);
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    if (!flat && item.type === "mark" && item.text === "/") {
      // Some lines have spaces around the slash: (x + 1) / (2a).
      const spaced = isSpace(items[index - 1]) && isSpace(items[index + 1]);
      const gap = spaced ? 1 : 0;
      const top = topOf(items, index - gap);
      const bottom = bottomOf(items, index + gap);
      if (
        isFraction(top, bottom) &&
        !isTyped(items, index - gap, top) &&
        (!spaced || [...top, ...bottom].some(isMathOnly))
      ) {
        pending.splice(pending.length - top.length - gap);
        flush();
        add({
          type: "fraction",
          top: side(top),
          bottom: side(bottom),
          ...(spaced ? { spaced } : {}),
        });
        index += bottom.length + gap;
        continue;
      }
    }
    pending.push(item);
  }
  flush();
  return nodes;
}

// Short statements such as "y ≥ 10" and "f(2) = 5" stay on one line.
const SHORT =
  /(?<![/+−·×-] ?)\b([a-z]|[a-zA-Z]\([^\s()]{1,3}\)) ([=<>≤≥]) (−?[\d.,/]*\d)(?!\d|[(²³a-z]| ?[+−/·×])/g;
// A number stays on the line of its unit: 1.8 m, 25 m/s, 400 N.
const MEASURE =
  /(\d) (?=(?:m|cm|mm|km|s|kg|g|mg|N|J|kJ|W|Pa|kPa|Hz|rad|L|mL|mol|K|atm|kg·m²)(?:\/[a-z³²]+)?[²³]?(?![\p{L}\d]))/gu;
export const keepShortMath = (text) =>
  String(text).replace(SHORT, "$1\u00a0$2\u00a0$3").replace(MEASURE, "$1\u00a0");

export const hasMath = (text) =>
  /[\p{L}\p{N})] ?\/ ?[\p{L}\p{N}(√∛]|\^\(|log_\w|[A-Za-zα-ωΑ-Ω]_[A-Za-z]|[√∛]/u.test(
    text,
  );

// The original line. parseMath() must never lose or change a character.
export const mathSource = (nodes) =>
  nodes
    .map((node) => {
      if (typeof node === "string") return node;
      const inside = node.inside && mathSource(node.inside);
      if (node.type === "group") return `(${inside})`;
      if (node.type === "power") return `^(${inside})`;
      if (node.type === "base" || node.type === "index") return `_${inside}`;
      if (node.type === "root") return node.sign + (node.group ? `(${inside})` : inside);
      const part = ({ group, inside: nested }) =>
        group ? `(${mathSource(nested)})` : mathSource(nested);
      return `${part(node.top)}${node.spaced ? " / " : "/"}${part(node.bottom)}`;
    })
    .join("");
