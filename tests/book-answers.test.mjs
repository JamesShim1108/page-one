// Typed answers in a book, and the list of answers behind the PSAT and SAT books.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { bookState, chooseVariant, quoted } from "../docs/app/book/engine.js";
import { kindOf } from "../docs/app/book/questions.js";
import { testBookStatus } from "../docs/app/book/status.js";
import { bookAnswer } from "../docs/app/book/store.js";
import { testMaterial } from "../docs/app/book/test-material.js";
import { createContentStore } from "../docs/app/content-store.js";
import {
  ANSWERS_KEY,
  answersBefore,
  answersForTest,
  itemAnswer,
  readAnswers,
} from "../docs/app/test-prep/answer-list.js";
import { createProgressStore } from "../docs/app/test-prep/progress.js";
import {
  clearTestPrep,
  exportTransfer,
  importTransfer,
} from "../docs/app/test-prep/transfer.js";
import { homePage } from "../docs/app/views/catalog.js";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const content = createContentStore({ fetchJson: read });
const on = (day, hour = 12) => new Date(2027, 0, day, hour).getTime();

function memory() {
  const map = new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    key: (index) => [...map.keys()][index] ?? null,
    get length() {
      return map.size;
    },
  };
}

const field = (id, key, label = "x =") => ({ id, type: "number", label, key });
const TYPED = {
  id: "t-1-p1",
  topicId: "t-1",
  concept: "a",
  format: "free",
  variants: [4, 6, 8].map((value) => ({
    stem: `Solve 2x = ${value}.`,
    parts: [{ id: "a", fields: [field("a1", value / 2)] }],
    solution: [`Divide by 2, so x = ${value / 2}.`],
  })),
};
const section = (answers = []) => ({ id: "a", answers });
const seen = (variant) => ({ questionId: TYPED.id, variant });

test("a typed question comes back with numbers that the student has not seen", () => {
  assert.equal(chooseVariant(section(), TYPED.id, 3), 0);
  assert.equal(chooseVariant(section([seen(0)]), TYPED.id, 3), 1);
  assert.equal(chooseVariant(section([seen(1)]), TYPED.id, 3), 2);
  assert.equal(chooseVariant(section([seen(0), seen(1), seen(2)]), TYPED.id, 3), 0);
  assert.equal(chooseVariant(section([seen(0)]), TYPED.id, 1), 0);
});

test("an empty box or one that cannot be read is not counted as an answer", () => {
  const kind = kindOf(TYPED);
  const asked = kind.prepare(TYPED, section());
  const [{ fields }] = asked.question.parts;
  const check = (value) => kind.check(asked, { [fields[0].id]: value });
  assert.match(check("").problem.text, /Answer every part/);
  const unread = check("2 +* (");
  assert.match(unread.problem.text, /could not be read/);
  assert.ok(unread.problem.messages[fields[0].id]);
  assert.deepEqual(check("2"), { correct: true });
  assert.deepEqual(check("5"), { correct: false });
});

test("a typed miss keeps what was written, the numbers, and the worked solution", () => {
  const kind = kindOf(TYPED);
  const { question } = kind.prepare(TYPED, section([seen(0)]));
  const [{ fields }] = question.parts;
  assert.deepEqual(bookAnswer(question, { [fields[0].id]: "5" }, on(4)), {
    questionId: TYPED.id,
    section: "t-1/a",
    correct: false,
    at: on(4),
    variant: 1,
    typed: true,
    picked: "x = 5",
    note: "Divide by 2, so x = 3.",
  });
  assert.equal(bookAnswer(question, { [fields[0].id]: "3" }, on(4)).note, undefined);
});

test("a choice that ends with the mark it tests keeps that mark", () => {
  assert.equal(quoted("fiction, Jules Verne,"), "“fiction, Jules Verne,”");
  assert.equal(quoted("It rained."), "“It rained.”");
  assert.equal(quoted("−8"), "“−8.”");
});

const ITEM = {
  id: "tp-rw-1",
  skillId: "rw-boundaries",
  sectionId: "rw",
  domainId: "rw-conventions",
  difficulty: "easy",
  choices: [
    { id: "A", text: "word," },
    { id: "B", text: "word" },
  ],
  answer: "B",
  rationales: { A: "No comma is needed." },
  explanation: "The clause runs on.",
};

test("PSAT and SAT practice is added to the list, except guesses and generated items", () => {
  const storage = memory();
  const store = createProgressStore({ storage, now: () => on(4) });
  store.record(ITEM, { correct: false, response: "A", seconds: 30 });
  store.record(ITEM, { correct: true, response: "B", guessed: true, seconds: 30 });
  store.record({ ...ITEM, id: "g-1", generated: true }, { correct: true, response: "B" });
  assert.deepEqual(readAnswers(storage, {}), [
    {
      questionId: "tp-rw-1",
      section: "rw-boundaries",
      correct: false,
      at: on(4),
      picked: "word,",
      note: "No comma is needed.",
    },
  ]);
  const typed = itemAnswer(
    { id: "m-1", skillId: "math-percentages", explanation: "Use 1.2." },
    { correct: false, response: "0.2", at: 5 },
  );
  assert.deepEqual([typed.picked, typed.typed, typed.note], ["0.2", true, "Use 1.2."]);
});

test("practice from before the books existed still counts", () => {
  const before = answersBefore({
    "q-1": { skill: "rw-boundaries", last: 5, correct: true, streak: 2 },
    "q-2": { skill: "rw-boundaries", last: 6, correct: true, streak: 0 },
    "q-3": { skill: "rw-boundaries", last: 7, correct: false, streak: 0 },
    "q-4": { last: 8 },
  });
  assert.deepEqual(
    before.map(({ questionId, correct }) => [questionId, correct]),
    [
      ["q-1", true],
      ["q-3", false],
    ],
  );
});

test("each PSAT and SAT book takes only the answers for its own skills", async () => {
  const { testPrep } = await content.page("test-prep");
  const find = (id) => testPrep.tests.find((entry) => entry.id === id);
  const answers = ["rw-boundaries", "math-circles", "strategy-calculator", "gone"].map(
    (skill, index) => ({
      questionId: `q-${index}`,
      section: skill,
      correct: true,
      at: 1,
    }),
  );
  const sections = (id) =>
    answersForTest(find(id), answers).map((answer) => answer.section);
  assert.deepEqual(sections("sat"), [
    "rw-conventions/rw-boundaries",
    "math-geometry-trig/math-circles",
    "strategy/strategy-calculator",
  ]);
  assert.ok(!sections("psat89").some((name) => name.endsWith("math-circles")));
});

test("a section of the SAT book folds after right answers on two days", async () => {
  const { test: sat, book } = await content.page("book", "sat");
  let now = on(4);
  const progress = createProgressStore({ storage: memory(), now: () => now });
  const material = testMaterial({ content, test: sat, progress });
  const answerOne = async (topicId, index) => {
    const { questions } = await material.readTopic(topicId);
    const topic = book.units.flatMap((unit) => unit.topics).find((t) => t.id === topicId);
    const ids = topic.sections[0].questionIds;
    const question = questions.find(({ id }) => id === ids[index]);
    const given = question.choices
      ? question.correctAnswer
      : question.item.acceptedAnswers[0];
    await material.save(question, given, now);
  };
  const state = () => bookState(book, material.answers(), now);
  const { startPages } = state();
  for (const topic of ["rw-information-ideas", "strategy"]) await answerOne(topic, 0);
  assert.equal(state().sections.filter((item) => item.folded).length, 0);
  now = on(5);
  assert.equal(state().due.length, 2);
  for (const topic of ["rw-information-ideas", "strategy"]) await answerOne(topic, 1);
  assert.equal(state().sections.filter((item) => item.folded).length, 2);
  assert.ok(state().pages < startPages);
  // The skill and its reviews count the practice question too, but not the strategy check.
  assert.equal(Object.keys(progress.value.items).length, 2);

  const status = await testBookStatus({ content, test: sat, progress, now });
  assert.deepEqual([status.pages, status.started], [state().pages, true]);
  const unused = await testBookStatus({
    content: { page: () => assert.fail("the book loaded") },
    test: sat,
    progress: { answers: [] },
  });
  assert.deepEqual([unused.started, unused.pages], [false, startPages]);
});

test("the answers move to another browser with the rest, and clear with the rest", () => {
  const storage = memory();
  createProgressStore({ storage, now: () => on(4) }).record(ITEM, {
    correct: false,
    response: "A",
  });
  const file = exportTransfer(storage);
  const target = memory();
  assert.equal(importTransfer(file, target).ok, true);
  assert.equal(importTransfer(file, target).ok, true);
  assert.deepEqual(readAnswers(target, {}), readAnswers(storage, {}));

  const unsafe = JSON.parse(file);
  unsafe.answers = [
    { questionId: "<img>", section: "a", correct: true, at: 1 },
    { questionId: "q", section: "a", correct: true, at: 1, extra: "x", typed: "yes" },
  ];
  delete unsafe.progress.items;
  const clean = memory();
  importTransfer(JSON.stringify(unsafe), clean);
  assert.deepEqual(readAnswers(clean, {}), [
    { questionId: "q", section: "a", correct: true, at: 1 },
  ]);
  // A file from before the books existed has no list.
  const older = JSON.parse(file);
  delete older.answers;
  const old = memory();
  importTransfer(JSON.stringify(older), old);
  assert.deepEqual(
    readAnswers(old, {}).map(({ questionId, correct }) => [questionId, correct]),
    [["tp-rw-1", false]],
  );
  clearTestPrep(target);
  assert.equal(target.getItem(ANSWERS_KEY), null);
});

test("the home page explains the books and links to every one", async () => {
  const data = await content.page("home");
  const owners = [...data.courses, ...data.tests].filter(({ book }) => book);
  const books = new Map(
    owners.map(({ id }) => [
      id,
      { pages: 40, startPages: 40, started: false, finished: false, due: 0 },
    ]),
  );
  const html = homePage(data, { resume: null, items: [] }, books);
  assert.match(html, /A book that gets shorter/);
  assert.match(html, /on two different days/);
  for (const { id } of owners) assert.ok(html.includes(`href="#/book/${id}"`), id);
  assert.ok(!html.includes("#/book/algebra2"));
  // If the sizes cannot be worked out, the page appears without the section.
  assert.doesNotMatch(
    homePage(data, { resume: null, items: [] }, new Map()),
    /A book that gets shorter/,
  );
});
