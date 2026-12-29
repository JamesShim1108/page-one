// AP Statistics topic titles and practices, passed to the shared course kit, with builders
// for the graphs of one variable.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "stats",
  learn: "Understand the statistics.",
  topics: {
    1.1: "Introducing Statistics: What Can We Learn from Data?",
    1.2: "Variables",
    1.3: "Tabular Representation and Summary Statistics for One Categorical Variable",
    1.4: "Graphical Representations for One Categorical Variable",
    1.5: "Graphical Representations for One Quantitative Variable",
    1.6: "Descriptions for One Quantitative Variable Distributions",
    1.7: "Summary Statistics for One Quantitative Variable",
    1.8: "Graphical Representations of Summary Statistics for One Quantitative Variable",
    1.9: "Comparisons of the Distributions for One Quantitative Variable",
    "1.10": "The Investigative Question Revisited and Data Collection",
    1.11: "Random Sampling",
    1.12: "Potential Problems with Sampling",
    1.13: "Experimental Design",
    2.1: "Tabular and Graphical Representations for the Distributions of Two Categorical Variables",
    2.2: "Summary Statistics for Two Categorical Variables",
    2.3: "Estimating Probabilities Using Simulation",
    2.4: "Introduction to Probability",
    2.5: "Mutually Exclusive Events",
    2.6: "Conditional Probability",
    2.7: "Independent Events and Unions of Events",
    2.8: "Introduction to Random Variables and Probability Distributions",
    2.9: "Parameters of Random Variables",
    "2.10": "The Binomial Distribution",
    2.11: "The Normal Distribution",
    2.12: "Sampling Distributions and the Central Limit Theorem",
    3.1: "Estimators",
    3.2: "Sampling Distributions for Sample Proportions",
    3.3: "Constructing a Confidence Interval for a Population Proportion",
    3.4: "Justifying a Claim Based on a Confidence Interval for a Population Proportion",
    3.5: "Setting Up a Test for a Population Proportion",
    3.6: "p-Values",
    3.7: "Carrying Out a Test for a Population Proportion",
    3.8: "Potential Errors When Performing Tests",
    3.9: "Sampling Distributions for the Difference Between Sample Proportions",
    "3.10":
      "Constructing a Confidence Interval for the Difference Between Two Population Proportions",
    3.11: "Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Proportions",
    3.12: "Setting Up a Test for the Difference Between Two Population Proportions",
    3.13: "Carrying Out a Test for the Difference Between Two Population Proportions",
    3.14: "Setting Up a Chi-Square Test for Homogeneity or Independence",
    3.15: "Carrying Out a Chi-Square Test for Homogeneity or Independence",
    4.1: "Sampling Distributions for Sample Means",
    4.2: "Constructing a Confidence Interval for a Population Mean or Population Mean Difference",
    4.3: "Justifying a Claim Based on a Confidence Interval for a Population Mean or Population Mean Difference",
    4.4: "Setting Up a Test for a Population Mean or Population Mean Difference",
    4.5: "Carrying Out a Test for a Population Mean or Population Mean Difference",
    4.6: "Sampling Distributions for the Difference Between Two Sample Means",
    4.7: "Constructing a Confidence Interval for the Difference Between Two Population Means",
    4.8: "Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means",
    4.9: "Setting Up a Test for the Difference Between Two Population Means",
    "4.10": "Carrying Out a Test for the Difference Between Two Population Means",
    5.1: "Graphical Representations Between Two Quantitative Variables",
    5.2: "Correlation",
    5.3: "Linear Regression Models",
    5.4: "Residuals",
    5.5: "Least-Squares Regression",
  },
  frqStyle: {
    exam: "AP Statistics",
    instructions:
      "A calculator is allowed. Allow about 22 minutes. Show your work, and write every answer in context.",
    placeholder: "Answer in context: name the variable, the units, and the group.",
    scaffold: [
      [
        "Stay in context",
        "Name the variable, the units, and the people or things. “The median is higher” is not enough.",
      ],
      [
        "Compare with comparing words",
        "Write “greater than” or “about the same as.” Two separate descriptions are not a comparison.",
      ],
      [
        "Show the numbers",
        "Write the setup for a calculation, such as Q3 + 1.5 × IQR, before the result.",
      ],
    ],
  },
  skills: {
    1: "formulate-questions",
    2: "collect-data",
    3: "analyze-data",
    4: "interpret-results",
  },
});
export const { lesson, bank, mix, frq } = kit;

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `stats-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});

const edges = (from, to, step) => {
  const list = [];
  for (let value = from; value <= to + 1e-9; value += step)
    list.push({ at: Number(value.toFixed(6)), label: String(Number(value.toFixed(6))) });
  return list;
};
const segment = (from, to) => ({ from, to });

// histogram(caption, alt, { start, width, counts, unit, every }): one bar for each count.
// every: put a number under every second edge, for example, when they are crowded.
// rise: the space between numbers on the vertical axis. label: what the axis shows.
export function histogram(
  caption,
  alt,
  { start, width, counts, unit, every = 1, rise, label = "count" },
) {
  const end = start + width * counts.length;
  const top = Math.max(...counts);
  const step = rise ?? (top > 12 ? 4 : top > 6 ? 2 : 1);
  const segments = counts.flatMap((count, index) => {
    const left = start + index * width;
    return count
      ? [
          segment([left, 0], [left, count]),
          segment([left, count], [left + width, count]),
          segment([left + width, 0], [left + width, count]),
        ]
      : [];
  });
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [start - width / 2, end + width * 1.5], y: [0, top + step] },
    ticks: { x: edges(start, end, width * every), y: edges(step, top + step, step) },
    axisLabels: { x: unit, y: label },
    segments: [segment([start, 0], [end, 0]), ...segments],
    interactive: false,
    height: 240,
  };
}

// dotplot(caption, alt, { counts: { value: how many }, from, to, step, unit })
export function dotplot(caption, alt, { counts, from, to, step = 1, unit }) {
  const top = Math.max(...Object.values(counts));
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [from - step / 2, to + step / 2], y: [0, top + 1.5] },
    ticks: { x: edges(from, to, step), y: [] },
    axisLabels: { x: unit, y: "" },
    grid: false,
    points: Object.entries(counts).flatMap(([value, count]) =>
      Array.from({ length: count }, (_, index) => ({
        at: [Number(value), index + 0.75],
      })),
    ),
    interactive: false,
    height: Math.max(160, 70 + 26 * top),
  };
}

// boxplots(caption, alt, { rows: [{ label, five: [min, Q1, median, Q3, max], outliers }], from, to, step, unit })
//   With outliers, the first and last numbers in five are where the whiskers stop.
export function boxplots(caption, alt, { rows, from, to, step, unit }) {
  const segments = [];
  const points = [];
  rows.forEach(({ five, outliers = [], label }, index) => {
    const y = (rows.length - index) * 2 - 0.8;
    const [low, q1, middle, q3, high] = five;
    segments.push(
      segment([low, y], [q1, y]),
      segment([q3, y], [high, y]),
      segment([low, y - 0.25], [low, y + 0.25]),
      segment([high, y - 0.25], [high, y + 0.25]),
      segment([q1, y - 0.55], [q3, y - 0.55]),
      {
        ...segment([q1, y + 0.55], [q3, y + 0.55]),
        ...(label ? { label, labelAt: middle, labelPosition: "n" } : {}),
      },
      segment([q1, y - 0.55], [q1, y + 0.55]),
      segment([q3, y - 0.55], [q3, y + 0.55]),
      segment([middle, y - 0.55], [middle, y + 0.55]),
    );
    points.push(...outliers.map((value) => ({ at: [value, y] })));
  });
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [from, to], y: [0, rows.length * 2 + 0.4] },
    ticks: { x: edges(from, to, step), y: [] },
    axisLabels: { x: unit, y: "" },
    grid: false,
    segments,
    ...(points.length ? { points } : {}),
    interactive: false,
    height: 90 + 80 * rows.length,
  };
}

// chances(caption, alt, { from, values, unit, rise }): a probability histogram for whole
// numbers. The bar for each value is centered on it.
export function chances(caption, alt, { from = 0, values, unit, rise = 0.1 }) {
  const drawing = histogram(caption, alt, {
    start: from - 0.5,
    width: 1,
    counts: values,
    unit,
    rise,
    label: "probability",
  });
  return {
    ...drawing,
    ticks: { ...drawing.ticks, x: edges(from, from + values.length - 1, 1) },
  };
}

// scatter(caption, alt, { points: [[x, y], ...], x: [from, to, step], y: [from, to, step],
//   units: [x label, y label], line: [a, b] }): line draws ŷ = a + bx.
export function scatter(caption, alt, { points, x, y, units, line }) {
  const [left, right] = x;
  const at = (value) => [value, line[0] + line[1] * value];
  return {
    type: "graph",
    caption,
    alt,
    window: { x: [left, right], y: [y[0], y[1]] },
    ticks: {
      x: edges(left + x[2], right - x[2], x[2]),
      y: edges(y[0] + y[2], y[1] - y[2], y[2]),
    },
    axisLabels: { x: units[0], y: units[1] },
    points: points.map((point) => ({ at: point })),
    ...(line ? { segments: [segment(at(left), at(right))] } : {}),
    interactive: false,
    height: 300,
  };
}

export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});
