// Builders for the PSAT/SAT lessons in this folder: one lesson per skill, shown on the
// skill's page above its guide and quiz. Runs at build time only. See "Lessons" in
// handbook/test-prep.md.
export { order, sort } from "../../activities.js";

// lesson(skill ID, { minutes, lead, parts, recap })
//   lead: one or two sentences on what the skill is and why it is worth the time
//   recap: three short lines to keep
export const lesson = (skillId, { minutes, lead, parts, recap }) => ({
  skillId,
  minutes,
  lead,
  parts,
  recap,
});

// part(title, blocks, check)
//   blocks: a string is a paragraph, [title, text] is a callout, and an object is a
//   ready-made block from one of the builders below
export const part = (title, blocks, check) => ({
  title,
  blocks: blocks.map((block) =>
    typeof block === "string"
      ? { type: "paragraph", text: block }
      : Array.isArray(block)
        ? { type: "callout", title: block[0], text: block[1] }
        : block,
  ),
  check,
});

// check(prompt, [[choice, why it misses, or null for the answer], ...], explanation, equals)
//   equals: for a math check with a number for an answer, a function that works it out a
//   second way. The build compares it with the choices.
export const check = (prompt, options, explanation, equals) => ({
  prompt,
  options: options.map(([text, why]) => ({ text, why })),
  explanation,
  ...(equals ? { answer: equals() } : {}),
});

// A check that cannot be answered without the lesson's reading. The book shows the reading
// above it.
export const aboutReading = (question) => ({ ...question, needsReading: true });

// A worked example. The student opens one step at a time and can predict the next one.
// steps: [[what to do, why or what it gives], ...]
export const example = (title, prompt, steps) => ({
  type: "example",
  title,
  prompt,
  steps: steps.map(([move, why]) => ({ move, why })),
});

// The same sentence done two ways, with what makes the difference.
export const pair = (wrong, wrongWhy, right, rightWhy) => ({
  type: "pair",
  wrong: { text: wrong, why: wrongWhy },
  right: { text: right, why: rightWhy },
});

// A few sentences to read, written by Page One for the lesson.
export const reading = (text) => ({ type: "reading", text });

export const table = (caption, columns, rows) => ({
  type: "table",
  caption,
  columns,
  rows,
});

// Drawings, in the same format as a question's figure (see handbook/test-prep.md).
//   plot: lines, points, and curves on a grid. A curve is { from, to, expression }.
//   shapes: polygons, circles, and labels. bars: one value for each category.
export const axis = (min, max, step = 1, label) => ({
  min,
  max,
  step,
  ...(label ? { label } : {}),
});
const figure = (drawing) => ({ type: "figure", figure: drawing });
export const plot = (alt, x, y, drawing) =>
  figure({ type: "plot", alt, x, y, ...drawing });
export const shapes = (alt, width, height, drawing) =>
  figure({ type: "shapes", alt, width, height, ...drawing });
export const bars = (alt, title, y, categories, values) =>
  figure({ type: "bars", alt, title, y, categories, series: [{ name: "", values }] });
