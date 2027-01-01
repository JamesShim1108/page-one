import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { nextLesson, learnPage } from "../docs/app/test-prep/learn.js";
import { pickCheck, pickQuiz } from "../docs/app/test-prep/lesson.js";
import {
  createLessonStore,
  lessonStatus,
  mergeLessons,
  readLessons,
} from "../docs/app/test-prep/lesson-progress.js";
import {
  pickRandom,
  randomPool,
  readFilters,
  streakOf,
} from "../docs/app/test-prep/random-problem.js";
import { createTestPrepSession } from "../docs/app/test-prep/session.js";
import { createRandom } from "../docs/app/test-prep/random.js";
import { createProgressStore, emptyProgress } from "../docs/app/test-prep/progress.js";
import { numberIn } from "../scripts/lib/test-prep-lessons.mjs";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const index = await read("test-prep/index.json");
const items = [
  ...(await read("test-prep/banks/rw.json")).items,
  ...(await read("test-prep/banks/math.json")).items,
];
const lessons = [
  ...(await read("test-prep/lessons/rw.json")).lessons,
  ...(await read("test-prep/lessons/math.json")).lessons,
];
const sat = index.tests.find((entry) => entry.id === "sat");
const skillsOf = (entry) =>
  entry.sections.flatMap((section) => section.domains.flatMap((domain) => domain.skills));
const fakeStorage = () => {
  const map = new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
  };
};

test("every skill on every test has a lesson and enough questions for its quiz", () => {
  for (const entry of index.tests)
    for (const skill of skillsOf(entry)) {
      const lesson = lessons.find((one) => one.skillId === skill.id);
      assert.equal(lesson.parts.length, skill.lesson.checks);
      const quiz = pickQuiz(
        items,
        entry,
        skill.id,
        emptyProgress(),
        createRandom(3).next,
      );
      assert.equal(quiz.length, 4, `${entry.id} ${skill.id}`);
      assert.equal(new Set(quiz.map((item) => item.id)).size, 4);
      assert.ok(quiz.every((item) => item.skillId === skill.id));
    }
});

test("lesson numbers are read from choices the way a student writes them", () => {
  assert.equal(numberIn("−7/2"), -3.5);
  assert.equal(numberIn("5,600"), 5600);
  assert.equal(numberIn("90°"), 90);
  assert.ok(Number.isNaN(numberIn("60π")));
});

test("a check takes wrong answers until the right one, and then locks", () => {
  const check = { options: [{ why: "No." }, { why: null }, { why: "No." }] };
  let state = pickCheck(check, { picked: [], solved: false }, 0);
  assert.deepEqual(state, { picked: [0], solved: false });
  state = pickCheck(check, state, 1);
  assert.equal(state.solved, true);
  assert.equal(pickCheck(check, state, 2), state);
});

test("a lesson is finished after every check and the quiz, and the next one follows", () => {
  const store = createLessonStore({ storage: fakeStorage(), now: () => 5 });
  const [first] = skillsOf(sat);
  assert.equal(nextLesson(sat, store.value).id, first.id);
  store.passCheck(first.id, 0);
  assert.equal(lessonStatus(store.value, first).state, "started");
  assert.equal(nextLesson(sat, store.value).id, first.id);
  for (let part = 1; part < first.lesson.checks; part += 1)
    store.passCheck(first.id, part);
  store.finishQuiz(first.id, 3, 4);
  assert.equal(lessonStatus(store.value, first).state, "done");
  // With one reading lesson finished, math is behind, so it comes next.
  assert.match(nextLesson(sat, store.value).id, /^math-/);
  const page = learnPage({ test: sat, lessons: store.value, progress: emptyProgress() });
  assert.match(page, /1 of 29 lessons finished/);
});

test("lesson records from two devices keep the most progress", () => {
  const one = readLessons({
    version: 1,
    lessons: { a: { checks: [0, 1], quiz: 2, of: 4, done: 9 }, "<b>": { checks: [0] } },
  });
  assert.deepEqual(Object.keys(one.lessons), ["a"]);
  const two = readLessons({
    version: 1,
    lessons: { a: { checks: [2], quiz: 4, of: 4, done: 3 } },
  });
  const merged = mergeLessons(one, two);
  assert.deepEqual(merged.lessons.a, { checks: [0, 1, 2], quiz: 4, of: 4, done: 9 });
  assert.deepEqual(mergeLessons(merged, two), merged);
});

test("random problems respect the filters and do not repeat until all are used", () => {
  const filters = readFilters(sat, {
    skill: "math-circles",
    section: "rw",
    level: "hard",
  });
  assert.equal(filters.section, "math", "a skill decides its own section");
  assert.equal(readFilters(sat, { section: "nope", level: "x" }).section, "");
  const pool = randomPool(items, sat, filters);
  assert.ok(pool.length > 1);
  const random = createRandom(7).next;
  const shown = [];
  for (let round = 0; round < pool.length; round += 1)
    shown.push(pickRandom({ items, test: sat, filters, shown, random }).id);
  assert.equal(new Set(shown).size, pool.length);
  const again = pickRandom({ items, test: sat, filters, shown, random }).id;
  assert.notEqual(again, shown.at(-1));
  assert.equal(streakOf([true, false, true, true]), 2);
});

test("a random session keeps going, and a skipped problem is not counted", () => {
  const session = createTestPrepSession({
    testPrep: index,
    test: sat,
    items,
    params: new URLSearchParams("mode=random&section=rw"),
    repaint: () => {},
    progress: createProgressStore({ storage: fakeStorage() }),
  });
  assert.match(session.page(), /Select an answer/);
  assert.doesNotMatch(session.page(), /Check answer/);
  const [first] = session.debug().ids;
  session.act("more");
  assert.equal(session.debug().ids.length, 1);
  assert.notEqual(session.debug().ids[0], first);
  session.setFilter("skill", "rw-transitions");
  const now = items.find((item) => item.id === session.debug().ids[0]);
  assert.equal(now.skillId, "rw-transitions");
  session.setFilter("section", "math");
  assert.equal(readFilters(sat, { section: "math" }).skill, "");
});

test("each lesson on taking the test opens, links to practice, and is listed", async () => {
  const { createStrategyPage } = await import("../docs/app/test-prep/strategy.js");
  const read = async (path) =>
    JSON.parse(
      await (
        await import("node:fs/promises")
      ).readFile(new URL(`../docs/generated/test-prep/${path}`, import.meta.url), "utf8"),
    );
  const testPrep = await read("index.json");
  const { lessons } = await read("lessons/strategy.json");
  assert.deepEqual(
    testPrep.strategy.map((entry) => entry.id),
    lessons.map((lesson) => lesson.id),
  );
  for (const test of testPrep.tests)
    for (const lesson of lessons) {
      const html = createStrategyPage({ test, testPrep, lesson, store: {} }).page();
      assert.ok(html.includes(`#/test-practice/${test.id}?`), lesson.id);
      assert.equal(html.match(/data-tp-check=/g).length, lesson.parts.length);
    }
});
