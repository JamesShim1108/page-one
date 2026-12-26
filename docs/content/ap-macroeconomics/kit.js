// AP Macroeconomics topic titles and skills, passed to the shared course kit, and
// builders for the graphs that economists draw.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "macro",
  learn: "Understand the economics.",
  topics: {
    1.1: "Scarcity",
    1.2: "Opportunity Cost and the Production Possibilities Curve (PPC)",
    1.3: "Comparative Advantage and Gains from Trade",
    1.4: "Demand",
    1.5: "Supply",
    1.6: "Market Equilibrium, Disequilibrium, and Changes in Equilibrium",
    2.1: "The Circular Flow and GDP",
    2.2: "Limitations of GDP",
    2.3: "Unemployment",
    2.4: "Price Indices and Inflation",
    2.5: "Costs of Inflation",
    2.6: "Real v. Nominal GDP",
    2.7: "Business Cycles",
    3.1: "Aggregate Demand (AD)",
    3.2: "Multipliers",
    3.3: "Short-Run Aggregate Supply (SRAS)",
    3.4: "Long-Run Aggregate Supply (LRAS)",
    3.5: "Equilibrium in the Aggregate Demand–Aggregate Supply (AD–AS) Model",
    3.6: "Changes in the AD–AS Model in the Short Run",
    3.7: "Long-Run Self-Adjustment",
    3.8: "Fiscal Policy",
    3.9: "Automatic Stabilizers",
    4.1: "Financial Assets",
    4.2: "Nominal v. Real Interest Rates",
    4.3: "Definition, Measurement, and Functions of Money",
    4.4: "Banking and the Expansion of the Money Supply",
    4.5: "The Money Market",
    4.6: "Monetary Policy",
    4.7: "The Loanable Funds Market",
    5.1: "Fiscal and Monetary Policy Actions in the Short Run",
    5.2: "The Phillips Curve",
    5.3: "Money Growth and Inflation",
    5.4: "Government Deficits and the National Debt",
    5.5: "Crowding Out",
    5.6: "Economic Growth",
    5.7: "Public Policy and Economic Growth",
    6.1: "Balance of Payments Accounts",
    6.2: "Exchange Rates",
    6.3: "The Foreign Exchange Market",
    6.4: "Effect of Changes in Policies and Economic Conditions on the Foreign Exchange Market",
    6.5: "Changes in the Foreign Exchange Market and Net Exports",
    6.6: "Real Interest Rates and International Capital Flows",
  },
  frqStyle: {
    exam: "AP Macroeconomics",
    instructions:
      "The exam gives you 60 minutes for three questions, with 10 of them for reading. Allow about 25 minutes for a 10-point question and 12 for a 5-point question. A four-function calculator is allowed. Draw graphs on paper, and describe them here.",
    placeholder: "Answer in a sentence or two. Show the numbers in any calculation.",
    scaffold: [
      [
        "Label everything",
        "A graph earns points for its axes, its curves, and its equilibrium. An unlabeled curve earns nothing.",
      ],
      [
        "Explain every link",
        "If the question says explain, name the cause, each step, and the result.",
      ],
      [
        "Shift or slide?",
        "Decide whether a curve moves or the economy moves along it before you write.",
      ],
    ],
  },
  skills: {
    1: "principles-and-models",
    2: "interpretation",
    3: "manipulation",
    4: "graphing-and-visuals",
  },
});
export const { lesson, bank, mix, frq } = kit;

// graph(caption, alt, x window, y window, drawing): a graph with a scale
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});

/**
 * A graph without numbers, as economists sketch them: straight curves, equilibrium
 * points, and dotted lines to the names of the values on each axis.
 *   axes: [horizontal name, vertical name]
 *   curves: [[name, kind, place, look], ...]
 *     kind "down" is y = place − x, "up" is y = place + x, "vertical" is x = place,
 *     and "flat" is y = place, in a window from 0 to 10
 *     look: a color number, or { color, dashed, at, position }
 *   marks: [[curve, curve, point label, horizontal value, vertical value, position], ...]
 *     or [vertical curve, null, "", horizontal value] to name the foot of a line
 */
export const sketch = (caption, alt, axes, curves, marks = [], extra = {}) => {
  const lines = Object.fromEntries(
    curves.map(([name, kind, place]) => [
      name,
      kind === "vertical"
        ? { x: place }
        : { m: { down: -1, up: 1, flat: 0 }[kind], b: place },
    ]),
  );
  const meet = (first, second) => {
    const [p, q] = [lines[first], lines[second]];
    if (!p || !q) throw new Error(`"${caption}": no curve ${p ? second : first}`);
    if (p.x !== undefined) return [p.x, q.m * p.x + q.b];
    if (q.x !== undefined) return [q.x, p.m * q.x + p.b];
    const x = (q.b - p.b) / (p.m - q.m);
    return [x, p.m * x + p.b];
  };
  const styled = (look) => (typeof look === "number" ? { color: look } : look || {});
  const functions = [];
  const segments = [];
  for (const [name, kind, place, look] of curves) {
    const { at, position, ...style } = styled(look);
    if (kind === "vertical") {
      segments.push({
        from: [place, 9.2],
        to: [place, 0],
        label: name,
        labelAt: place,
        labelPosition: position || "e",
        ...style,
      });
      continue;
    }
    const domain =
      kind === "down"
        ? [Math.max(0.8, place - 9), Math.min(8.8, place - 1.7)]
        : kind === "up"
          ? [Math.max(0.8, 0.8 - place), Math.min(8.8, 9 - place)]
          : [0, 9];
    functions.push({
      expr: `${place} ${{ down: "- x", up: "+ x", flat: "+ 0x" }[kind]}`,
      domain,
      label: name,
      labelAt: at ?? domain[1],
      labelPosition: position || (kind === "down" ? "ne" : "n"),
      ...style,
    });
  }
  const ticks = { x: [], y: [] };
  const add = (axis, at, label) => {
    if (label && !ticks[axis].some((tick) => Math.abs(tick.at - at) < 0.01))
      ticks[axis].push({ at, label });
  };
  // A mark with no second curve only names the foot of a vertical line.
  for (const [first, second, , x] of marks)
    if (second === null) add("x", lines[first].x, x);
  const crossings = marks.filter(([, second]) => second !== null);
  const points = crossings.map(([first, second, label, x, y, position]) => {
    const at = meet(first, second);
    if (x) segments.push({ from: [at[0], 0], to: at, dashed: true, color: 4 });
    if (y) segments.push({ from: [0, at[1]], to: at, dashed: true, color: 4 });
    add("x", at[0], x);
    add("y", at[1], y);
    return { at, label: label || "", position: position || "e" };
  });
  const { height, ...others } = extra;
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [0, 10], y: [0, 10] },
    ticks: {
      x: ticks.x.length ? ticks.x : [{ at: 10, label: "" }],
      y: ticks.y.length ? ticks.y : [{ at: 10, label: "" }],
    },
    grid: false,
    axisLabels: { x: axes[0], y: axes[1] },
    height: height || 300,
    functions,
    segments,
    points,
    interactive: false,
    ...others,
  };
};
