// Builders for the graphs that economists draw, shared by AP Macroeconomics and AP
// Microeconomics. Runs at build time only.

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

// One set of cost curves for every graph of a firm, so that the rules hold exactly:
// marginal cost crosses each average curve at its lowest point.
//   MC = (q − 3)²/4 + 2.2, and the total variable cost is the area under it.
const LOW = 2.2;
const cost = {
  MC: (q) => (q - 3) ** 2 / 4 + LOW,
  AVC: (q) => ((q - 3) ** 3 + 27) / (12 * q) + LOW,
  ATC: (q, fixed) => cost.AVC(q) + fixed / q,
};
const COST_LINES = {
  MC: () => `(x-3)^2/4 + ${LOW}`,
  AVC: () => `((x-3)^3 + 27)/(12*x) + ${LOW}`,
  ATC: (fixed) => `((x-3)^3 + 27)/(12*x) + ${LOW} + ${fixed}/x`,
};

// Where two curves meet, found by halving an interval in which their order changes.
function crossing(f, g, from, to) {
  let [low, high] = [from, to];
  const sign = Math.sign(f(low) - g(low));
  if (sign === Math.sign(f(high) - g(high))) throw new Error("the curves do not cross");
  for (let step = 0; step < 60; step += 1) {
    const middle = (low + high) / 2;
    if (Math.sign(f(middle) - g(middle)) === sign) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}
const short = (value) => Number(value.toFixed(3));

/**
 * A graph of one firm, with no numbers on the axes.
 *   price: a price taker’s price, drawn as a flat line, or "break-even" or "shutdown" for
 *     the lowest point of ATC or AVC. With no price and no demand, only the cost curves are
 *     drawn, and the lowest points of ATC and AVC are marked.
 *   demand: [a, b] for a firm with market power, whose demand is P = a − bQ. Marginal
 *     revenue is drawn with it. "tangent" touches ATC, as in the long run of
 *     monopolistic competition.
 *   show: which cost curves to draw, from "MC", "ATC", and "AVC"
 *   fixed: the fixed cost, which sets the height of ATC
 *   names: { quantity, price, cost, line } for the values on the axes
 *   shade: "profit" fills the rectangle between price and ATC, for a profit or a loss,
 *     and "deadweight" fills the triangle between demand and MC past the firm’s quantity
 *   efficient: a name for the quantity where demand meets MC
 * The quantity is worked out from MR = MC, so that the drawing cannot be wrong.
 */
export function firm(
  caption,
  alt,
  {
    price,
    demand,
    show = ["MC", "ATC"],
    fixed = 14,
    names = {},
    shade,
    efficient,
    height = 320,
  },
) {
  const atc = (q) => cost.ATC(q, fixed);
  const bottom = {
    "break-even": () => atc(crossing(cost.MC, atc, 3.5, 9)),
    shutdown: () => cost.MC(4.5),
  };
  const functions = [];
  const line = (expr, domain, label, look = {}) =>
    functions.push({
      expr,
      domain: domain.map(short),
      label,
      labelAt: short(domain[1]),
      labelPosition: "e",
      ...look,
    });
  let quantity;
  let charged;
  if (demand) {
    let [a, b] = demand === "tangent" ? [] : demand;
    if (demand === "tangent") {
      // The demand curve that touches ATC at a quantity below its lowest point.
      quantity = 4.4;
      const slope = (atc(quantity + 0.001) - atc(quantity - 0.001)) / 0.002;
      b = -slope;
      a = atc(quantity) + b * quantity;
    }
    const rising = Math.max(3, a / (2 * b));
    quantity = crossing((q) => a - 2 * b * q, cost.MC, 1.5, Math.min(8.5, rising));
    charged = a - b * quantity;
    line(`${short(a)} - ${short(b)}*x`, [0, Math.min(9.4, (a - 0.3) / b)], "D");
    line(`${short(a)} - ${short(2 * b)}*x`, [0, Math.min(9.4, a / (2 * b))], "MR", {
      labelPosition: "ne",
      color: 2,
    });
    if (efficient || shade === "deadweight")
      efficient = {
        name: efficient || "",
        at: crossing((q) => a - b * q, cost.MC, quantity, 9),
      };
  } else if (price !== undefined) {
    charged = typeof price === "number" ? price : bottom[price]();
    quantity = crossing(() => charged, cost.MC, 3, 9);
    line(`${short(charged)} + 0x`, [0, 9.2], names.line || "P = MR", {
      labelAt: 0.3,
      labelPosition: "ne",
      color: 2,
    });
  }
  const top = 9.6;
  const drawn = { MC: [0.6, 8.7], AVC: [0.5, 9], ATC: [0.9, 9] };
  for (const name of show) {
    let [from, to] = drawn[name];
    const f = name === "ATC" ? atc : cost[name];
    while (f(from) > top) from += 0.05;
    while (f(to) > top) to -= 0.05;
    line(COST_LINES[name](fixed), [from, to], name, {
      color: { MC: 1, ATC: 3, AVC: 4 }[name],
      labelPosition: name === "MC" ? "w" : "e",
    });
  }
  const bare = {
    type: "graph",
    caption,
    alt,
    window: { x: [0, 10.4], y: [0, 10] },
    grid: false,
    axisLabels: { x: "Quantity", y: "Price, cost" },
    height,
    functions,
    interactive: false,
  };
  if (quantity === undefined) {
    const lowest = crossing(cost.MC, atc, 3.5, 9);
    return {
      ...bare,
      ticks: { x: [{ at: 10.4, label: "" }], y: [{ at: 10, label: "" }] },
      points: [
        ...(show.includes("ATC") ? [{ at: [short(lowest), short(atc(lowest))] }] : []),
        ...(show.includes("AVC") ? [{ at: [4.5, short(cost.MC(4.5))] }] : []),
      ],
    };
  }
  const average = atc(quantity);
  const segments = [
    {
      from: [short(quantity), 0],
      to: [short(quantity), short(charged)],
      dashed: true,
      color: 4,
    },
    {
      from: [0, short(charged)],
      to: [short(quantity), short(charged)],
      dashed: true,
      color: 4,
    },
  ];
  const ticks = {
    x: [{ at: short(quantity), label: names.quantity || "q" }],
    y: names.price ? [{ at: short(charged), label: names.price }] : [],
  };
  const points = [{ at: [short(quantity), short(charged)] }];
  if (demand) points.push({ at: [short(quantity), short(cost.MC(quantity))] });
  const regions = [];
  if (shade === "profit") {
    regions.push({
      expr: `${short(charged)}`,
      base: `${short(average)}`,
      from: 0,
      to: short(quantity),
      color: charged >= average ? 1 : 3,
    });
    segments.push({
      from: [0, short(average)],
      to: [short(quantity), short(average)],
      dashed: true,
      color: 4,
    });
    if (names.cost) ticks.y.push({ at: short(average), label: names.cost });
  }
  if (efficient) {
    if (efficient.name) ticks.x.push({ at: short(efficient.at), label: efficient.name });
    segments.push({
      from: [short(efficient.at), 0],
      to: [short(efficient.at), short(cost.MC(efficient.at))],
      dashed: true,
      color: 4,
    });
    if (shade === "deadweight")
      regions.push({
        expr: functions[0].expr,
        base: COST_LINES.MC(),
        from: short(quantity),
        to: short(efficient.at),
        color: 3,
      });
  }
  return {
    ...bare,
    ticks: { x: ticks.x, y: ticks.y.length ? ticks.y : [{ at: 10, label: "" }] },
    segments,
    points,
    regions,
  };
}

const AREAS = { CS: 1, PS: 2, Tax: 4, Cost: 4, DWL: 3 };

/**
 * One market with numbers on its axes, and with the surplus areas filled in.
 *   demand: [a, b] draws P = a − bQ, and supply: [c, d] draws P = c + dQ
 *   window: [largest quantity, largest price], ticks: [quantity step, price step]
 *   q, buyers, sellers: the quantity traded and the price on each side. Each may be a
 *     slider expression. They are the equilibrium unless given.
 *   shade: names from "CS", "PS", "Tax" (between the two prices), and "DWL"
 *   flat: [[label, price, look], ...] horizontal lines, such as a world price
 *   names: other names for the two curves, such as { S: "MC" }
 *   more: any graph fields. Lists are added to the ones drawn here.
 */
export function market(
  caption,
  alt,
  {
    demand,
    supply,
    window,
    ticks,
    q,
    buyers,
    sellers,
    shade = [],
    flat = [],
    names: called = {},
    more = {},
  },
) {
  const [a, b] = demand;
  const [c, d] = supply;
  const D = `${a} - ${b}*x`;
  const S = `${c} + ${d}*x`;
  const equilibrium = (a - c) / (b + d);
  const price = a - b * equilibrium;
  const quantity = q ?? equilibrium;
  const [paid, received] = [buyers ?? price, sellers ?? price];
  const area = {
    CS: { expr: D, base: `${paid}`, from: 0, to: quantity },
    PS: { expr: `${received}`, base: S, from: 0, to: quantity },
    Tax: { expr: `${paid}`, base: `${received}`, from: 0, to: quantity },
    DWL: { expr: D, base: S, from: quantity, to: equilibrium },
  };
  const names = [];
  if ([quantity, paid, received].every((value) => typeof value === "number")) {
    const third = quantity * 0.3;
    const heights = {
      CS: [third, (a - b * third + paid) / 2],
      PS: [third, (c + d * third + received) / 2],
      Tax: [quantity * 0.74, received + (paid - received) * 0.28],
      DWL: [
        quantity + (equilibrium - quantity) / 3,
        (a - b * quantity + c + d * quantity + price) / 3,
      ],
    };
    for (const name of shade)
      names.push({
        at: heights[name].map(short),
        mark: false,
        label: name,
        position: "c",
      });
  }
  const reach = window[0] * 0.92;
  // A demand line that ends near the axis is named higher up, clear of “Quantity.”
  const low = a - b * reach < 0.14 * window[1];
  const lists = {
    functions: [
      {
        expr: D,
        domain: [0, short(Math.min(reach, a / b))],
        label: called.D || "D",
        labelAt: short(low ? (a - 0.17 * window[1]) / b : reach),
        labelPosition: low ? "ne" : "e",
      },
      {
        expr: S,
        domain: [Math.max(0, short(-c / d)), short(Math.min(reach, (window[1] - c) / d))],
        label: called.S || "S",
        labelAt: short(Math.min(reach, (window[1] * 0.97 - c) / d)),
        labelPosition: "e",
        color: 2,
      },
      ...flat.map(([label, level, look = {}]) => ({
        expr: `${level} + 0x`,
        domain: [0, short(reach)],
        label,
        labelPosition: "ne",
        color: 4,
        ...look,
      })),
    ],
    regions: shade.map((name) => ({ ...area[name], color: AREAS[name] })),
    points: names,
    segments: [],
  };
  const { functions, regions, points, segments, ...others } = more;
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [0, window[0]], y: [0, window[1]] },
    ticks: { x: ticks[0], y: ticks[1] },
    axisLabels: { x: "Quantity", y: "Price ($)" },
    height: 320,
    functions: [...lists.functions, ...(functions || [])],
    regions: [...lists.regions, ...(regions || [])],
    points: [...lists.points, ...(points || [])],
    segments: [...lists.segments, ...(segments || [])],
    ...(others.sliders ? {} : { interactive: false }),
    ...others,
  };
}
