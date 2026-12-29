// Which lessons a student has finished, kept in this browser only.
import { browserStorage } from "./progress.js";

export const LESSONS_KEY = "page-one:test-prep:lessons";

// { version: 1, lessons: { [skillId]: { checks: [part numbers], quiz: best score, of, done } } }

export function readLessons(value) {
  const lessons = {};
  const source = value?.version === 1 && value.lessons ? value.lessons : {};
  for (const [id, entry] of Object.entries(source)) {
    if (!/^[a-z0-9-]{1,80}$/.test(id) || !entry) continue;
    const small = (number) =>
      Number.isInteger(number) && number >= 0 && number < 100 ? number : 0;
    lessons[id] = {
      checks: [
        ...new Set((Array.isArray(entry.checks) ? entry.checks : []).map(small)),
      ].sort((a, b) => a - b),
      quiz: Math.min(small(entry.quiz), small(entry.of)),
      of: small(entry.of),
      done: Number.isFinite(entry.done) && entry.done > 0 ? entry.done : 0,
    };
  }
  return { version: 1, lessons };
}

// Two records of one lesson become one that keeps the most progress.
export function mergeLessons(current, incoming) {
  const lessons = { ...current.lessons };
  for (const [id, entry] of Object.entries(incoming.lessons)) {
    const mine = lessons[id];
    lessons[id] = mine
      ? {
          checks: [...new Set([...mine.checks, ...entry.checks])].sort((a, b) => a - b),
          ...(entry.quiz > mine.quiz || !mine.of
            ? { quiz: entry.quiz, of: entry.of }
            : { quiz: mine.quiz, of: mine.of }),
          done: Math.max(mine.done, entry.done),
        }
      : entry;
  }
  return { version: 1, lessons };
}

export function lessonStatus(value, skill) {
  const entry = value.lessons[skill.id];
  if (!entry || !skill.lesson) return { state: "new", share: 0 };
  const steps = skill.lesson.checks + 1;
  const finished =
    Math.min(entry.checks.length, skill.lesson.checks) + (entry.of ? 1 : 0);
  if (finished >= steps) return { state: "done", share: 1 };
  return { state: finished ? "started" : "new", share: finished / steps };
}

export function createLessonStore({
  storage = browserStorage(),
  now = () => Date.now(),
} = {}) {
  let value;
  try {
    value = readLessons(JSON.parse(storage?.getItem(LESSONS_KEY) || "null"));
  } catch {
    value = readLessons(null);
  }
  const update = (skillId, change) => {
    const entry = value.lessons[skillId] || { checks: [], quiz: 0, of: 0, done: 0 };
    value = {
      version: 1,
      lessons: { ...value.lessons, [skillId]: { ...entry, ...change(entry) } },
    };
    try {
      storage?.setItem(LESSONS_KEY, JSON.stringify(value));
    } catch {
      // The lesson still works. It just will not be marked as finished next time.
    }
  };
  return {
    get value() {
      return value;
    },
    passCheck: (skillId, index) =>
      update(skillId, (entry) => ({
        checks: [...new Set([...entry.checks, index])].sort((a, b) => a - b),
      })),
    finishQuiz: (skillId, right, of) =>
      update(skillId, (entry) => ({
        quiz: Math.max(entry.quiz, right),
        of,
        done: entry.done || now(),
      })),
  };
}
