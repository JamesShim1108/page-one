// Contracts for the PSAT/SAT lessons in docs/content/test-prep/lessons: one lesson for
// every skill, kept short, with a check after every idea. Runs at build time only.
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { requireValue, requireText, validateBlocks } from "./validate.mjs";
import { sampleFigure, validateFigure } from "./test-prep.mjs";

export const LESSON_LIMITS = Object.freeze({
  parts: [3, 5],
  paragraphWords: 60,
  words: [220, 1100],
});
const HANDS_ON = new Set(["example", "sort", "order", "pair", "figure", "table"]);
const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

// "−7/2", "$1,200", "35%", and "12 meters" as numbers, or NaN when text is not a number.
export function numberIn(text) {
  const match = text
    .replaceAll("−", "-")
    .replaceAll(",", "")
    .match(/^\$?(-?\d+(?:\.\d+)?)(?:\/(\d+))?(?:%|°)?(?: [a-z][a-z ]*)?$/i);
  return match ? Number(match[1]) / Number(match[2] || 1) : NaN;
}

function blockText(block) {
  const own = (value) =>
    typeof value === "string"
      ? [value]
      : Array.isArray(value)
        ? value.flatMap(own)
        : value && typeof value === "object"
          ? Object.values(value).flatMap(own)
          : [];
  return block.type === "figure" ? "" : own({ ...block, type: undefined }).join(" ");
}

function validateLessonBlock(block, at) {
  if (block.type === "example") {
    requireText(block.title, at);
    requireText(block.prompt, at);
    requireValue(block.steps?.length >= 2, at, "a worked example has two or more steps");
    for (const step of block.steps) {
      requireText(step.move, at);
      requireText(step.why, at);
    }
  } else if (block.type === "pair") {
    for (const side of [block.wrong, block.right]) {
      requireText(side?.text, at);
      requireText(side.why, at);
    }
  } else if (block.type === "reading") requireText(block.text, at);
  else if (block.type === "figure") validateFigure(block.figure, at);
  else {
    validateBlocks([block], new Map(), at);
    if (block.type === "paragraph")
      requireValue(
        wordCount(block.text) <= LESSON_LIMITS.paragraphWords,
        at,
        `a paragraph has at most ${LESSON_LIMITS.paragraphWords} words: "${block.text.slice(0, 50)}…"`,
      );
  }
}

function validateCheck(check, at) {
  requireText(check?.prompt, at);
  requireText(check.explanation, at);
  const { options } = check;
  requireValue(
    Array.isArray(options) &&
      options.length >= 3 &&
      options.length <= 4 &&
      new Set(options.map((option) => option.text)).size === options.length,
    at,
    "a check has three or four different choices",
  );
  requireValue(
    options.filter((option) => option.why === null).length === 1,
    at,
    "a check has one answer",
  );
  for (const option of options) {
    requireText(option.text, at);
    if (option.why !== null) requireText(option.why, at);
  }
  if (check.answer === undefined) return;
  const value = check.answer;
  requireValue(Number.isFinite(value), at, "the worked-out answer must be a number");
  for (const option of options) {
    const same = Math.abs(numberIn(option.text) - value) < 1e-9;
    requireValue(
      same === (option.why === null),
      at,
      `"${option.text}" and the worked-out answer ${value} do not agree`,
    );
  }
}

// The rules that every lesson keeps. Returns the place of the answer in each check.
function validateLesson(lesson, at) {
  const positions = [];
  requireText(lesson.lead, at);
  requireValue(
    Number.isInteger(lesson.minutes) && lesson.minutes >= 4 && lesson.minutes <= 15,
    at,
    "minutes is 4 to 15",
  );
  const [fewest, most] = LESSON_LIMITS.parts;
  requireValue(
    lesson.parts?.length >= fewest && lesson.parts.length <= most,
    at,
    `a lesson has ${fewest} to ${most} parts`,
  );
  requireValue(lesson.recap?.length === 3, at, "the recap has three lines");
  lesson.recap.forEach((line) => requireText(line, at));
  let words = 0;
  lesson.parts.forEach((part, index) => {
    const place = `${at} part ${index + 1}`;
    requireText(part.title, place);
    requireValue(part.blocks?.length > 0, place, "a part needs blocks");
    for (const block of part.blocks) {
      validateLessonBlock(block, place);
      words += wordCount(blockText(block));
    }
    requireValue(
      part.blocks.some((block) => HANDS_ON.has(block.type)),
      place,
      "a part needs an example, activity, table, or drawing, and not only paragraphs",
    );
    validateCheck(part.check, `${place} check`);
    requireValue(
      !part.check.needsReading ||
        lesson.parts.some(({ blocks }) => blocks.some(({ type }) => type === "reading")),
      place,
      "a check about the reading needs a reading block in its lesson",
    );
    positions.push(part.check.options.findIndex((option) => option.why === null));
  });
  const [short, long] = LESSON_LIMITS.words;
  requireValue(
    words >= short && words <= long,
    at,
    `a lesson has ${short} to ${long} words in its blocks, and this one has ${words}`,
  );
  return positions;
}

function requireMixedAnswers(positions, location) {
  for (const position of [0, 1, 2]) {
    const share = positions.filter((entry) => entry === position).length;
    requireValue(
      share <= positions.length * 0.45,
      location,
      `${share} of ${positions.length} checks have the answer in place ${position + 1}`,
    );
  }
}

export function validateLessons(lessons, skills, location) {
  const seen = new Set();
  const positions = [];
  for (const lesson of lessons) {
    const at = `${location} ${lesson.skillId}`;
    requireValue(skills.has(lesson.skillId), at, `unknown skill ${lesson.skillId}`);
    requireValue(!seen.has(lesson.skillId), at, "each skill has one lesson");
    seen.add(lesson.skillId);
    positions.push(...validateLesson(lesson, at));
  }
  for (const id of skills.keys())
    requireValue(seen.has(id), location, `skill ${id} has no lesson`);
  requireMixedAnswers(positions, location);
  return lessons;
}

// Lessons on taking the test, which belong to no skill.
export function validateStrategy(lessons, location) {
  const positions = lessons.flatMap((lesson) => {
    const at = `${location} ${lesson.id}`;
    requireValue(
      /^strategy-[a-z-]+$/.test(lesson.id),
      at,
      "the ID starts with strategy-",
    );
    requireText(lesson.title, at);
    return validateLesson(lesson, at);
  });
  requireValue(
    new Set(lessons.map((lesson) => lesson.id)).size === lessons.length,
    location,
    "lesson IDs are unique",
  );
  requireMixedAnswers(positions, location);
  return lessons;
}

const ship = (lesson) => ({
  ...lesson,
  parts: lesson.parts.map((part) => ({
    ...part,
    blocks: part.blocks.map((block) =>
      block.type === "figure" ? { ...block, figure: sampleFigure(block.figure) } : block,
    ),
    check: {
      prompt: part.check.prompt,
      options: part.check.options,
      explanation: part.check.explanation,
      ...(part.check.needsReading ? { needsReading: true } : {}),
    },
  })),
});

// Reads every file in the folder except kit.js, and writes one file for each section.
// Returns the lessons, and { [skillId]: { minutes, checks } } for the index.
export async function compileLessons({ root, skills, emit, readModule, exists }) {
  const folder = join(root, "lessons");
  if (!(await exists(folder))) return { lessons: [], summaries: {} };
  const lessons = [];
  for (const name of (await readdir(folder)).sort())
    if (name.endsWith(".js") && name !== "kit.js")
      lessons.push(...(await readModule(join(folder, name), "lessons")));
  validateLessons(lessons, skills, "test-prep/lessons");
  const sections = new Map();
  for (const [id, { section }] of skills)
    sections.set(section.id, [...(sections.get(section.id) || []), id]);
  for (const [sectionId, ids] of sections)
    emit(`test-prep/lessons/${sectionId}.json`, {
      schemaVersion: 1,
      sectionId,
      lessons: ids.map((id) => ship(lessons.find((lesson) => lesson.skillId === id))),
    });
  return {
    lessons,
    summaries: Object.fromEntries(
      lessons.map(({ skillId, minutes, parts }) => [
        skillId,
        { minutes, checks: parts.length },
      ]),
    ),
  };
}

// Returns the lessons, and [{ id, title, minutes, checks }] for the index.
export async function compileStrategy({ root, emit, readModule, exists }) {
  const file = join(root, "strategy.js");
  if (!(await exists(file))) return { lessons: [], summaries: [] };
  const lessons = validateStrategy(
    await readModule(file, "lessons"),
    "test-prep/strategy.js",
  );
  emit("test-prep/lessons/strategy.json", {
    schemaVersion: 1,
    lessons: lessons.map(ship),
  });
  return {
    lessons,
    summaries: lessons.map(({ id, title, minutes, parts }) => ({
      id,
      title,
      minutes,
      checks: parts.length,
    })),
  };
}
