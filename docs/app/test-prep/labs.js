// Small hands-on activities for the skill guides. Each lab gives a goal to reach
// with sliders or taps, so a student predicts and tests instead of reading.
//
// A lab is data plus pure functions:
//   controls: sliders and button groups; their values make up the state
//   setup(random): hidden targets for this round
//   view(state, target): the picture and readout as HTML
//   check(state, target): { done, text } shown under the picture
import { escapeHtml as esc } from "../ui.js";

const n = (value) => {
  const rounded = Math.round(value * 100) / 100;
  return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
};
const plus = (value) => (value < 0 ? `− ${n(-value)}` : `+ ${n(value)}`);
const co = (value, letter) =>
  value === 1 ? letter : value === -1 ? `−${letter}` : `${n(value)}${letter}`;
const lineText = (m, b) => (m === 0 ? n(b) : `${co(m, "x")}${b ? ` ${plus(b)}` : ""}`);
const shifted = (letter, value) =>
  value === 0 ? `${letter}²` : `(${letter} ${plus(-value)})²`;
const pickInt = (random, low, high) => low + Math.floor(random() * (high - low + 1));

// ---------- A square coordinate plane from −10 to 10 ----------

const SIZE = 340;
const at = (value) => ((value + 10) / 20) * SIZE;
const X = (value) => at(value).toFixed(1);
const Y = (value) => (SIZE - at(value)).toFixed(1);

function curve(f, className) {
  const points = [];
  for (let x = -10; x <= 10.001; x += 0.2) {
    const y = f(x);
    if (Math.abs(y) < 40) points.push(`${X(x)},${Y(y)}`);
  }
  return `<polyline class="${className}" points="${points.join(" ")}"/>`;
}

function plane(body, alt) {
  const grid = [];
  for (let value = -10; value <= 10; value += 2) {
    grid.push(
      `<line class="tp-fig-grid" x1="${X(value)}" x2="${X(value)}" y1="0" y2="${SIZE}"/><line class="tp-fig-grid" x1="0" x2="${SIZE}" y1="${Y(value)}" y2="${Y(value)}"/>`,
    );
    if (value && Math.abs(value) < 10)
      grid.push(
        `<text class="tp-lab-tick" x="${X(value)}" y="${Number(Y(0)) + 13}" text-anchor="middle">${n(value)}</text><text class="tp-lab-tick" x="${Number(X(0)) - 5}" y="${Number(Y(value)) + 4}" text-anchor="end">${n(value)}</text>`,
      );
  }
  return `<svg class="tp-lab-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${esc(alt)}">${grid.join("")}<line class="tp-fig-axis" x1="0" x2="${SIZE}" y1="${Y(0)}" y2="${Y(0)}"/><line class="tp-fig-axis" y1="0" y2="${SIZE}" x1="${X(0)}" x2="${X(0)}"/>${body}</svg>`;
}

const dot = (x, y, className = "tp-lab-dot") =>
  `<circle class="${className}" cx="${X(x)}" cy="${Y(y)}" r="5"/>`;
const readout = (html) => `<p class="tp-lab-readout">${html}</p>`;
const slider = (id, label, min, max, value, step = 1) => ({
  type: "range",
  id,
  label,
  min,
  max,
  step,
  value,
});

const SENTENCES = [
  {
    left: "The museum closed early",
    right: "the staff needed time to move the statue",
    second: "independent",
    marks: { comma: false, semicolon: true, colon: true, none: false },
  },
  {
    left: "The museum closed early",
    right: "because the staff needed time to move the statue",
    second: "dependent",
    marks: { comma: false, semicolon: false, colon: false, none: true },
  },
  {
    left: "Although the storm had passed",
    right: "the ferry stayed in the harbor",
    second: "after-dependent",
    marks: { comma: true, semicolon: false, colon: false, none: false },
  },
  {
    left: "The garden needed three things",
    right: "sunlight, water, and patience",
    second: "list",
    marks: { comma: false, semicolon: false, colon: true, none: false },
  },
  {
    left: "The bridge was finished in May",
    right: "but it did not open until July",
    second: "conjunction",
    marks: { comma: true, semicolon: false, colon: false, none: false },
  },
  {
    left: "The astronomer Vera Rubin",
    right: "studied how galaxies rotate",
    second: "subject-verb",
    marks: { comma: false, semicolon: false, colon: false, none: true },
  },
];
const MARK_NOTES = {
  independent:
    "Both sides can stand alone, so a comma by itself makes a comma splice and no mark makes a run-on. A semicolon works, and a colon works because the second side explains the first.",
  dependent:
    "“Because…” cannot stand alone here, and it follows the main clause, so no mark is needed.",
  "after-dependent":
    "“Although…” opens the sentence as a dependent clause, so a comma sets it off from the main clause.",
  list: "The first side is a complete sentence that promises a list, so a colon introduces it.",
  conjunction:
    "“But” joins two complete sentences, and that pattern takes a comma before the conjunction.",
  "subject-verb":
    "The left side is the subject and the right side starts with its verb. A single punctuation mark must never separate them.",
};
const MARKS = [
  ["comma", ",", "Comma"],
  ["semicolon", ";", "Semicolon"],
  ["colon", ":", "Colon"],
  ["none", "", "No mark"],
];

const LINKS = [
  {
    first: "Most desert plants flower after the summer rains.",
    second: "the brittlebush blooms in early spring.",
    kind: "contrast",
    word: "By contrast,",
  },
  {
    first: "The old mill lost its water supply when the river shifted.",
    second: "its owners converted it to steam power.",
    kind: "result",
    word: "As a result,",
  },
  {
    first: "Several birds use tools to find food.",
    second: "the woodpecker finch probes bark with a cactus spine.",
    kind: "example",
    word: "For example,",
  },
  {
    first: "The composer wrote the opening theme in a single night.",
    second: "she spent two years revising the finale.",
    kind: "contrast",
    word: "However,",
  },
  {
    first: "The new trail is shorter than the old one.",
    second: "it avoids the steepest part of the ridge.",
    kind: "addition",
    word: "In addition,",
  },
  {
    first: "The potters shaped each bowl and left it in the sun to dry.",
    second: "they painted it with a thin layer of slip.",
    kind: "sequence",
    word: "Next,",
  },
  {
    first: "The team’s first three samples were contaminated.",
    second: "it had to repeat the entire trial.",
    kind: "result",
    word: "Consequently,",
  },
];
const LINK_KINDS = [
  ["contrast", "Contrast"],
  ["result", "Result"],
  ["example", "Example"],
  ["addition", "Addition"],
  ["sequence", "Sequence"],
];

const mean = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
const median = (list) => {
  const sorted = [...list].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

export const labs = {
  line: {
    title: "Match the line",
    goal: "Move the sliders until your line covers the dashed one.",
    controls: [slider("m", "Slope", -4, 4, 1, 0.5), slider("b", "y-intercept", -8, 8, 0)],
    setup: (random) => ({
      m: pickInt(random, -6, 6) / 2 || 1.5,
      b: pickInt(random, -6, 6) || 3,
    }),
    view: ({ m, b }, target) =>
      `${plane(`${curve((x) => target.m * x + target.b, "tp-lab-target")}${curve((x) => m * x + b, "tp-lab-line")}${dot(0, b)}`, `Your line, y = ${lineText(m, b)}, and a dashed target line that crosses the y-axis at ${n(target.b)}.`)}${readout(`y = ${esc(lineText(m, b))}`)}`,
    check({ m, b }, target) {
      if (m === target.m && b === target.b)
        return {
          done: true,
          text: `Matched. ${m === 0 ? "Flat" : `${m < 0 ? "Down" : "Up"} ${n(Math.abs(m))} for every 1 right`}, starting at ${n(b)}.`,
        };
      if (b === target.b)
        return {
          text: "The y-intercept is correct. Next, adjust the slope: in which direction does the dashed line slant, and how steeply?",
        };
      return {
        text: "Start with the y-intercept: where does the dashed line cross the y-axis?",
      };
    },
  },
  system: {
    title: "How many solutions?",
    goal: "Create a system with no solution, and then one with infinitely many.",
    controls: [
      slider("m", "Slope of your line", -3, 3, -1),
      slider("b", "y-intercept of your line", -6, 6, 5),
    ],
    setup: (random) => ({
      m: pickInt(random, 1, 3) * (random() < 0.5 ? -1 : 1),
      b: pickInt(random, -4, 4),
    }),
    view({ m, b }, target) {
      const x = m === target.m ? null : (target.b - b) / (m - target.m);
      const crossing =
        x !== null && Math.abs(x) <= 10 && Math.abs(m * x + b) <= 10
          ? dot(x, m * x + b)
          : "";
      return `${plane(`${curve((v) => target.m * v + target.b, "tp-lab-target")}${curve((v) => m * v + b, "tp-lab-line")}${crossing}`, `Two lines: y = ${lineText(m, b)} and y = ${lineText(target.m, target.b)}.`)}${readout(`Yours: y = ${esc(lineText(m, b))}<br>Fixed: y = ${esc(lineText(target.m, target.b))}`)}`;
    },
    check({ m, b }, target) {
      if (m !== target.m)
        return { text: "Different slopes always cross once: exactly one solution." };
      if (b === target.b)
        return {
          done: true,
          text: "Same slope and same intercept: one line drawn twice, so infinitely many solutions.",
        };
      return {
        done: true,
        text: "Same slope, different intercepts: parallel lines, so no solution. Now slide the intercept to make infinitely many.",
      };
    },
  },
  parabola: {
    title: "Move the vertex",
    goal: "Match the dashed parabola. Observe the effect of each parameter.",
    controls: [
      slider("a", "a (stretch and direction)", -2, 2, 1, 0.5),
      slider("h", "h (left and right)", -6, 6, 0),
      slider("k", "k (up and down)", -8, 8, 0),
    ],
    setup: (random) => ({
      a: [-1, -0.5, 0.5, 1, 2][pickInt(random, 0, 4)],
      h: pickInt(random, 1, 5) * (random() < 0.5 ? -1 : 1),
      k: pickInt(random, 1, 6) * (random() < 0.5 ? -1 : 1),
    }),
    view: ({ a, h, k }, target) =>
      `${plane(`${curve((x) => target.a * (x - target.h) ** 2 + target.k, "tp-lab-target")}${curve((x) => a * (x - h) ** 2 + k, "tp-lab-line")}${dot(h, k)}`, `Your parabola has its vertex at (${n(h)}, ${n(k)}). The dashed target has its vertex at (${n(target.h)}, ${n(target.k)}).`)}${readout(`f(x) = ${a === 0 ? esc(n(k)) : `${a === 1 ? "" : a === -1 ? "−" : n(a)}${esc(shifted("x", h))}${k ? ` ${esc(plus(k))}` : ""}`}<br>Vertex: (${n(h)}, ${n(k)})`)}`,
    check({ a, h, k }, target) {
      if (a === target.a && h === target.h && k === target.k)
        return {
          done: true,
          text: `Matched. The ${a > 0 ? "minimum" : "maximum"} value is k = ${n(k)}, and it happens at x = h = ${n(h)}.`,
        };
      if (h === target.h && k === target.k)
        return {
          text: "The vertex is in place. Now fix the width and direction with a.",
        };
      return { text: "Find the vertex first: h is its x-value and k is its y-value." };
    },
  },
  circle: {
    title: "Build the circle",
    goal: "Match the dashed circle, then compare the signs in the equation.",
    controls: [
      slider("h", "Center x", -6, 6, 0),
      slider("k", "Center y", -6, 6, 0),
      slider("r", "Radius", 1, 6, 2),
    ],
    setup: (random) => ({
      h: pickInt(random, 1, 4) * (random() < 0.5 ? -1 : 1),
      k: pickInt(random, 1, 4) * (random() < 0.5 ? -1 : 1),
      r: pickInt(random, 3, 5),
    }),
    view: ({ h, k, r }, target) => {
      const ring = (spec, className) =>
        `<circle class="${className}" cx="${X(spec.h)}" cy="${Y(spec.k)}" r="${((spec.r / 20) * SIZE).toFixed(1)}"/>`;
      return `${plane(`${ring(target, "tp-lab-target")}${ring({ h, k, r }, "tp-lab-line")}${dot(h, k)}`, `Your circle has center (${n(h)}, ${n(k)}) and radius ${r}. The dashed circle has center (${n(target.h)}, ${n(target.k)}) and radius ${target.r}.`)}${readout(`${esc(shifted("x", h))} + ${esc(shifted("y", k))} = ${r * r}<br>Center: (${n(h)}, ${n(k)}), radius ${r}`)}`;
    },
    check({ h, k, r }, target) {
      if (h === target.h && k === target.k && r === target.r)
        return {
          done: true,
          text: `Matched. The signs flip inside the parentheses, and the right side is ${r}² = ${r * r}, not ${r}.`,
        };
      if (h === target.h && k === target.k)
        return { text: "The center is correct. Now match the radius." };
      return { text: "Move the center first, then the radius." };
    },
  },
  triangle: {
    title: "Sine and cosine of complementary angles",
    goal: "Find the angle where sin A and cos A are equal.",
    controls: [slider("t", "Angle A (degrees)", 5, 85, 25, 5)],
    setup: () => ({}),
    view({ t }) {
      const angle = (t * Math.PI) / 180;
      const [w, h] = [260 * Math.cos(angle), 260 * Math.sin(angle)];
      const [x0, y0] = [30, 300];
      return `<svg class="tp-lab-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="Right triangle with angle A of ${t} degrees and angle B of ${90 - t} degrees."><polygon class="tp-lab-shape" points="${x0},${y0} ${x0 + w},${y0} ${x0 + w},${y0 - h}"/><path class="tp-lab-line" d="M ${x0 + w - 12} ${y0} v -12 h 12"/><line class="tp-lab-side-a" x1="${x0 + w}" x2="${x0 + w}" y1="${y0}" y2="${y0 - h}"/><line class="tp-lab-side-b" x1="${x0}" x2="${x0 + w}" y1="${y0}" y2="${y0}"/><text class="tp-lab-label" x="${x0 - 18}" y="${y0 + 6}">A</text><text class="tp-lab-label" x="${x0 + w - 4}" y="${y0 - h - 10}">B</text><text class="tp-lab-tick" x="${x0 + w / 2}" y="${y0 + 20}" text-anchor="middle">adjacent to A</text><text class="tp-lab-tick" x="${x0 + w / 2 - 14}" y="${y0 - h / 2 - 10}" text-anchor="end">1</text></svg>${readout(`sin A = ${n(Math.sin(angle))} = cos B<br>cos A = ${n(Math.cos(angle))} = sin B<br>A + B = ${t}° + ${90 - t}° = 90°`)}`;
    },
    check: ({ t }) =>
      t === 45
        ? {
            done: true,
            text: "At 45° the two legs are equal, so sine and cosine match. At every angle, sin A equals cos of the other acute angle.",
          }
        : {
            text:
              t < 45
                ? "Cosine is greater here: the adjacent side is the longer leg."
                : "Sine is greater here: the opposite side is the longer leg.",
          },
  },
  center: {
    title: "Effect of an extreme value on the mean",
    goal: "Raise the mean by at least 3 without changing the median.",
    controls: [slider("last", "Largest value", 9, 60, 9)],
    setup: () => ({ list: [3, 4, 5, 6, 7, 8] }),
    view({ last }, { list }) {
      const data = [...list, last];
      const place = (value) => 15 + (value / 60) * 310;
      return `<svg class="tp-lab-svg tp-lab-svg--wide" viewBox="0 0 340 120" role="img" aria-label="Dot plot of ${data.join(", ")}. Mean ${n(mean(data))}, median ${n(median(data))}."><line class="tp-fig-axis" x1="15" x2="325" y1="80" y2="80"/>${[0, 10, 20, 30, 40, 50, 60].map((value) => `<text class="tp-lab-tick" x="${place(value)}" y="98" text-anchor="middle">${value}</text>`).join("")}${data.map((value) => `<circle class="tp-lab-dot" cx="${place(value)}" cy="70" r="5"/>`).join("")}<line class="tp-lab-side-a" x1="${place(mean(data))}" x2="${place(mean(data))}" y1="24" y2="80"/><text class="tp-lab-tick" x="${place(mean(data)) + 5}" y="22">mean</text><line class="tp-lab-side-b" x1="${place(median(data))}" x2="${place(median(data))}" y1="44" y2="80"/><text class="tp-lab-tick" x="${place(median(data)) + 5}" y="42">median</text></svg>${readout(`Values: ${data.join(", ")}<br>Mean: ${n(mean(data))} &nbsp; Median: ${n(median(data))}`)}`;
    },
    check({ last }, { list }) {
      const rise = mean([...list, last]) - mean([...list, 9]);
      return rise >= 3
        ? {
            done: true,
            text: `The mean rose by ${n(rise)}, and the median did not change. The median depends only on position; the mean depends on the size of every value.`,
          }
        : {
            text: `The mean has risen by ${n(rise)}. Keep pulling, and watch the median.`,
          };
    },
  },
  percent: {
    title: "Successive percent changes multiply",
    goal: "Raise the price by 25%, then find the cut that returns it to $100.",
    controls: [
      slider("up", "Increase (%)", 0, 100, 0, 5),
      slider("down", "Then decrease (%)", 0, 60, 0, 5),
    ],
    setup: () => ({}),
    view({ up, down }) {
      const raised = 100 + up;
      const end = (raised * (100 - down)) / 100;
      const bar = (y, value, label, className) =>
        `<rect class="${className}" x="0" y="${y}" width="${(value / 200) * 340}" height="26"/><text class="tp-lab-tick" x="6" y="${y + 42}">${label}</text>`;
      return `<svg class="tp-lab-svg tp-lab-svg--wide" viewBox="0 0 340 170" role="img" aria-label="Bars: start $100, raised to $${n(raised)}, then cut to $${n(end)}.">${bar(4, 100, "Start: $100", "tp-lab-bar")}${bar(58, raised, `After the increase: $${n(raised)}`, "tp-lab-bar tp-lab-bar--b")}${bar(112, end, `After the decrease: $${n(end)}`, "tp-lab-bar")}</svg>${readout(`100 × ${n(1 + up / 100)} × ${n(1 - down / 100)} = ${n(end)}`)}`;
    },
    check({ up, down }) {
      const end = ((100 + up) * (100 - down)) / 100;
      if (up === 25 && down === 20)
        return {
          done: true,
          text: "A 25% increase is undone by a 20% decrease, because the 20% is taken from the larger price, $125.",
        };
      if (up === 25 && down === 25)
        return {
          text: "Not back to $100: 25% of $125 is more than 25% of $100. Try a smaller cut.",
        };
      return {
        text:
          up === 25
            ? `Now at $${n(end)}. Adjust the decrease.`
            : "Set the increase to 25% first.",
      };
    },
  },
  growth: {
    title: "Linear growth and exponential growth",
    goal: "Find the first year when the percent plan passes the fixed plan.",
    controls: [slider("t", "Year", 0, 20, 0)],
    setup: (random) => ({ add: [60, 70, 80][pickInt(random, 0, 2)], rate: 0.1 }),
    view({ t }, { add, rate }) {
      const fixed = (year) => 400 + add * year;
      const grown = (year) => 400 * (1 + rate) ** year;
      const px = (year) => 20 + (year / 20) * 310;
      const py = (value) => 190 - (value / 2800) * 180;
      const path = (f, className) =>
        `<polyline class="${className}" points="${Array.from({ length: 21 }, (_, year) => `${px(year)},${py(f(year)).toFixed(1)}`).join(" ")}"/>`;
      return `<svg class="tp-lab-svg tp-lab-svg--wide" viewBox="0 0 340 210" role="img" aria-label="In year ${t}, the fixed plan has $${Math.round(fixed(t))} and the percent plan has $${Math.round(grown(t))}."><line class="tp-fig-axis" x1="20" x2="330" y1="190" y2="190"/>${path(fixed, "tp-lab-side-b")}${path(grown, "tp-lab-line")}<line class="tp-fig-grid" x1="${px(t)}" x2="${px(t)}" y1="5" y2="190"/><circle class="tp-lab-dot" cx="${px(t)}" cy="${py(grown(t))}" r="5"/><circle class="tp-lab-dot tp-lab-dot--b" cx="${px(t)}" cy="${py(fixed(t))}" r="5"/><text class="tp-lab-tick" x="175" y="206" text-anchor="middle">Year</text></svg>${readout(`Fixed: 400 + ${add}(${t}) = $${Math.round(fixed(t))}<br>Percent: 400(1.1)<sup>${t}</sup> = $${Math.round(grown(t))}`)}`;
    },
    check({ t }, { add, rate }) {
      const ahead = (year) => 400 * (1 + rate) ** year > 400 + add * year;
      const first = Array.from({ length: 21 }, (_, year) => year).find(
        (year) => year > 0 && ahead(year),
      );
      if (t === first)
        return {
          done: true,
          text: `Year ${t} is the first. Adding a constant amount produces a line; multiplying by a constant factor produces a curve that eventually exceeds it.`,
        };
      return {
        text: ahead(t)
          ? "The percent plan is already ahead. Is this the first year that happens?"
          : "The fixed plan is still ahead or tied. Continue.",
      };
    },
  },
  sample: {
    title: "Larger samples, smaller error",
    goal: "Set the sample size, then draw samples. Reduce the margin of error to less than 5%.",
    controls: [
      {
        type: "steps",
        id: "size",
        label: "People in each sample",
        value: 25,
        options: [25, 100, 400, 1600],
      },
    ],
    setup: (random) => ({ share: 0.35 + random() * 0.3, random }),
    view({ size }, { share, random }) {
      const draws = Array.from({ length: 12 }, () => {
        // Close to a random draw of `size` people: the average of twelve random
        // numbers has a bell shape.
        const bell = Array.from({ length: 12 }, random).reduce(
          (sum, value) => sum + value,
          -6,
        );
        return Math.min(
          0.99,
          Math.max(0.01, share + bell * Math.sqrt((share * (1 - share)) / size)),
        );
      });
      const margin = 1.96 * Math.sqrt((share * (1 - share)) / size);
      const px = (value) => 10 + value * 320;
      return `<svg class="tp-lab-svg tp-lab-svg--wide" viewBox="0 0 340 170" role="img" aria-label="Twelve samples of ${size} people. Results range from ${Math.round(Math.min(...draws) * 100)}% to ${Math.round(Math.max(...draws) * 100)}%.">${draws.map((value, index) => `<line class="tp-lab-side-b" x1="${px(Math.max(0, value - margin))}" x2="${px(Math.min(1, value + margin))}" y1="${12 + index * 11}" y2="${12 + index * 11}"/><circle class="tp-lab-dot" cx="${px(value)}" cy="${12 + index * 11}" r="3.5"/>`).join("")}<line class="tp-lab-side-a" x1="${px(share)}" x2="${px(share)}" y1="4" y2="146"/><text class="tp-lab-tick" x="10" y="164">0%</text><text class="tp-lab-tick" x="330" y="164" text-anchor="end">100%</text><text class="tp-lab-tick" x="${px(share)}" y="164" text-anchor="middle">true value</text></svg>${readout(`Sample size ${size}: margin of error about ${n(margin * 100)}%`)}`;
    },
    check({ size }, { share }) {
      const margin = 1.96 * Math.sqrt((share * (1 - share)) / size);
      return margin < 0.05
        ? {
            done: true,
            text: "Sampling four times as many people reduces the margin by about half. Most intervals cover the true value, but not every one has to.",
          }
        : { text: "The samples still vary widely. Increase the sample size." };
    },
  },
  punctuation: {
    title: "Select the punctuation",
    goal: "Try each mark between the two parts. More than one may be correct.",
    controls: [
      {
        type: "choice",
        id: "mark",
        label: "Mark",
        value: "",
        options: MARKS.map(([id, , label]) => [id, label]),
      },
    ],
    setup: (random, round) => ({
      index: (round + Math.floor(random() * 2)) % SENTENCES.length,
    }),
    view({ mark }, { index }) {
      const { left, right } = SENTENCES[index];
      const symbol = mark ? MARKS.find(([id]) => id === mark)[1] : "";
      return `<p class="tp-lab-sentence">${esc(left)}<span class="tp-lab-slot ${mark ? "is-set" : ""}">${mark ? esc(symbol) || "&nbsp;" : "?"}</span> ${esc(right)}.</p>`;
    },
    check({ mark }, { index }) {
      const sentence = SENTENCES[index];
      if (!mark)
        return { text: "First ask: can the left part stand alone? Can the right part?" };
      return sentence.marks[mark]
        ? {
            done: true,
            text: `Correct. This mark is acceptable. ${MARK_NOTES[sentence.second]}`,
          }
        : {
            wrong: true,
            text: "Incorrect. Determine whether each side is a complete sentence.",
          };
    },
  },
  transitions: {
    title: "Name the relationship first",
    goal: "Decide how the second sentence relates to the first. Then view the transition.",
    controls: [
      {
        type: "choice",
        id: "kind",
        label: "Relationship",
        value: "",
        options: LINK_KINDS,
      },
    ],
    setup: (random, round) => ({
      index: (round + Math.floor(random() * 2)) % LINKS.length,
    }),
    view({ kind }, { index }) {
      const { first, second, word, kind: right } = LINKS[index];
      return `<p class="tp-lab-sentence">${esc(first)} <span class="tp-lab-slot tp-lab-slot--wide ${kind === right ? "is-set" : ""}">${kind === right ? esc(word) : "______"}</span> ${esc(second)}</p>`;
    },
    check({ kind }, { index }) {
      const { kind: right } = LINKS[index];
      if (!kind)
        return { text: "Cover the blank and state the relationship in your own words." };
      if (kind === right)
        return {
          done: true,
          text: `Yes, ${right}. On the test, cross out every choice that shows a different relationship, even if it sounds smooth.`,
        };
      return {
        wrong: true,
        text: "Read both sentences again. Does the second continue, contrast with, or result from the first?",
      };
    },
  },
};

// ---------- Rendering ----------

export const initialLab = (lab) =>
  Object.fromEntries(lab.controls.map((control) => [control.id, control.value]));

function controlView(control, state, labId) {
  const id = `tp-lab-${labId}-${control.id}`;
  if (control.type === "range")
    return `<div class="tp-lab-control"><label for="${id}">${esc(control.label)}</label><output for="${id}" data-lab-output="${esc(control.id)}">${n(state[control.id])}</output><input id="${id}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${state[control.id]}" data-lab-range="${esc(control.id)}"></div>`;
  const options = control.options.map((option) =>
    Array.isArray(option) ? option : [option, String(option)],
  );
  return `<div class="tp-lab-control tp-lab-control--set" role="group" aria-label="${esc(control.label)}">${options.map(([value, label]) => `<button type="button" class="tp-chip" data-lab-set="${esc(control.id)}" data-value="${esc(value)}" aria-pressed="${String(state[control.id]) === String(value)}">${esc(label)}</button>`).join("")}</div>`;
}

const statusView = ({ done, wrong, text }) =>
  `<p class="tp-lab-status ${done ? "is-done" : wrong ? "is-wrong" : ""}">${done ? "✓ " : ""}${esc(text)}</p>`;

export function labView(labId) {
  const lab = labs[labId];
  if (!lab) return "";
  return `<section class="tp-lab" data-lab="${esc(labId)}" aria-labelledby="tp-lab-${esc(labId)}-title">
    <div class="tp-lab-head"><div><p class="eyebrow">Try it</p><h2 id="tp-lab-${esc(labId)}-title">${esc(lab.title)}</h2><p>${esc(lab.goal)}</p></div>
      <button type="button" class="btn secondary" data-lab-new>New one</button></div>
    <div class="tp-lab-body"><div data-lab-view></div><div class="tp-lab-side"><div data-lab-controls></div><div data-lab-status aria-live="polite"></div></div></div>
  </section>`;
}

export function mountLab(root, { random = Math.random } = {}) {
  const element = root.querySelector("[data-lab]");
  const lab = labs[element?.dataset.lab];
  if (!lab) return () => {};
  const part = (name) => element.querySelector(`[data-lab-${name}]`);
  let round = 0;
  let state;
  let target;
  // Dragging a slider must not replace the slider, so only the picture, the
  // readings, and the status are redrawn.
  function draw() {
    part("view").innerHTML = lab.view(state, target);
    part("status").innerHTML = statusView(lab.check(state, target));
    for (const output of element.querySelectorAll("[data-lab-output]"))
      output.textContent = n(state[output.dataset.labOutput]);
    for (const button of element.querySelectorAll("[data-lab-set]"))
      button.setAttribute(
        "aria-pressed",
        String(String(state[button.dataset.labSet]) === button.dataset.value),
      );
  }
  function start() {
    state = initialLab(lab);
    target = lab.setup(random, round);
    part("controls").innerHTML = lab.controls
      .map((control) => controlView(control, state, element.dataset.lab))
      .join("");
    draw();
  }
  const onInput = (event) => {
    const id = event.target.dataset?.labRange;
    if (!id) return;
    state = { ...state, [id]: Number(event.target.value) };
    draw();
  };
  const onClick = (event) => {
    if (event.target.closest?.("[data-lab-new]")) {
      round += 1;
      start();
      return;
    }
    const button = event.target.closest?.("[data-lab-set]");
    if (!button) return;
    const { labSet: id, value } = button.dataset;
    const control = lab.controls.find((entry) => entry.id === id);
    state = { ...state, [id]: control.type === "steps" ? Number(value) : value };
    draw();
  };
  element.addEventListener("input", onInput);
  element.addEventListener("click", onClick);
  start();
  return () => {
    element.removeEventListener("input", onInput);
    element.removeEventListener("click", onClick);
  };
}
