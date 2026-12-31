import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { compileBook, QUESTIONS_TO_FOLD } from "../scripts/lib/book.mjs";
import { createContentStore } from "../docs/app/content-store.js";
import { createLocalAdapter } from "../docs/app/storage/adapter.js";
import {
  createExportEnvelope,
  parseImportText,
  planImport,
  stringifyExport,
} from "../docs/app/backup/format.js";
import { createBookController } from "../docs/app/book/controller.js";
import {
  bookState,
  choiceOrder,
  chooseQuestion,
  inOrder,
  joinAnswers,
  marginNotes,
  sectionState,
  sheetOrder,
} from "../docs/app/book/engine.js";
import { sheetBody } from "../docs/app/book/sheet.js";
import { bookStatus } from "../docs/app/book/status.js";
import { bookAnswer, createBookStore, quizAnswers } from "../docs/app/book/store.js";
import { createQuizEngine } from "../docs/app/quiz/engine.js";
import { parseRoute } from "../docs/app/router.js";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const content = () => createContentStore({ fetchJson: read });

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
}
const localAdapter = (storage = memoryStorage()) =>
  createLocalAdapter({ indexedDB: null, storage });

// Local times, because the rules count the student's own calendar days.
const on = (day, hour = 12, minute = 0) => new Date(2027, 0, day, hour, minute).getTime();
const right = (at) => ({ correct: true, at });
const wrong = (at) => ({ correct: false, at });

const BOOK = {
  schemaVersion: 1,
  words: 1200,
  units: [1, 2].map((number) => ({
    id: `u-${number}`,
    number,
    title: `Unit ${number}`,
    topics: [
      {
        id: `t-${number}`,
        code: `${number}.1`,
        title: `Topic ${number}`,
        sections: ["a", "b"].map((id) => ({
          id,
          title: id === "a" ? "Who ruled?" : "Trade grew.",
          takeaway: `Takeaway ${number}${id}.`,
          words: 300,
          foldedWords: 10,
          questionIds: [`${number}${id}1`, `${number}${id}2`],
        })),
      },
    ],
  })),
};
const answer = (section, correct, at, more = {}) => ({
  questionId: `${section}-q`,
  section,
  correct,
  at,
  ...more,
});
const ALL = ["t-1/a", "t-1/b", "t-2/a", "t-2/b"];

test("a section folds only after correct answers on two different days", () => {
  const evening = sectionState([right(on(4, 22)), right(on(4, 23))]);
  assert.equal(evening.right, 1);
  assert.equal(evening.folded, false);
  // Less than a day later, but on the next calendar day.
  assert.equal(sectionState([right(on(4, 22)), right(on(5, 7))]).folded, true);
});

test("a folded section comes back after 7 and 21 days, and an early answer does not count", () => {
  const folded = [right(on(4)), right(on(5))];
  assert.equal(sectionState(folded).due, on(12, 0));
  assert.equal(sectionState([...folded, right(on(11, 23, 59))]).right, 2);
  const back = [...folded, right(on(12, 0, 1))];
  assert.equal(sectionState(back).right, 3);
  assert.equal(sectionState(back).due, on(33, 0));
  assert.equal(sectionState([...back, right(on(32))]).cleared, false);
  assert.equal(sectionState([...back, right(on(33))]).cleared, true);
});

test("a miss opens the section again at any time", () => {
  const cleared = [right(on(4)), right(on(5)), right(on(12)), right(on(33))];
  assert.equal(sectionState(cleared).cleared, true);
  const missed = sectionState([...cleared, wrong(on(40))]);
  assert.deepEqual([missed.right, missed.folded, missed.misses], [0, false, 1]);
  // It can start again on the same day.
  assert.equal(sectionState([...cleared, wrong(on(40)), right(on(40, 13))]).right, 1);
  // In a test that is graded all at once, a miss is not hidden by a correct answer.
  assert.equal(sectionState(inOrder([wrong(on(4)), right(on(4))])).right, 0);
});

test("pages fall as sections fold, and the book finishes on one page", () => {
  const start = bookState(BOOK, [], on(4));
  assert.deepEqual([start.pages, start.started, start.finished], [4, false, false]);
  assert.equal(start.next.key, "t-1/a");

  const some = [answer("t-1/a", true, on(4)), answer("t-1/a", true, on(5), {})];
  const partly = bookState(BOOK, some, on(5));
  assert.deepEqual([partly.pages, partly.folded, partly.open], [3, 1, 3]);
  assert.equal(partly.next.key, "t-1/b");
  assert.equal(partly.nextDue, on(12, 0));
  assert.deepEqual(
    bookState(BOOK, some, on(12, 8)).due.map((section) => section.key),
    ["t-1/a"],
  );

  const all = ALL.flatMap((key) => [answer(key, true, on(4)), answer(key, true, on(5))]);
  const done = bookState(BOOK, all, on(6));
  assert.deepEqual([done.pages, done.open, done.finished], [1, 0, true]);
  const again = bookState(BOOK, [...all, answer("t-2/b", false, on(7))], on(7));
  assert.equal(again.finished, false);
  assert.equal(again.next.key, "t-2/b");
});

test("questions rotate, and their choices change places", () => {
  const section = { questionIds: ["q1", "q2", "q3"], answers: [] };
  assert.equal(chooseQuestion(section), "q1");
  section.answers.push({ questionId: "q1", at: 1 });
  assert.equal(chooseQuestion(section), "q2");
  section.answers.push({ questionId: "q2", at: 2 }, { questionId: "q3", at: 3 });
  assert.equal(chooseQuestion(section), "q1");
  const orders = [0, 1, 2, 3, 4, 5].map((turn) => choiceOrder("q1", 4, turn));
  for (const order of orders) assert.deepEqual(order.toSorted(), [0, 1, 2, 3]);
  assert.deepEqual(choiceOrder("q1", 4, 2), orders[2]);
  assert.ok(new Set(orders.map(String)).size > 1);
});

test("two lists of answers join without repeats or unreadable lines", () => {
  const first = answer("t-1/a", true, on(4));
  const second = answer("t-1/a", false, on(5), { note: "Because." });
  const bad = [
    null,
    {},
    { ...first, at: "yesterday" },
    { ...first, at: 5, note: { html: "<b>" } },
  ];
  assert.deepEqual(joinAnswers([second, ...bad], [first, second]), [first, second]);
});

test("the sheet puts the most missed sections first and covers each unit", () => {
  const missed = answer("t-2/b", false, on(5), {
    picked: "<i>Rome</i>",
    note: "It was Song China.",
  });
  const state = bookState(BOOK, [missed, answer("t-1/a", true, on(4))], on(6));
  assert.deepEqual(
    sheetOrder(state).map((section) => section.key),
    ["t-2/b", "t-1/a", "t-2/a", "t-1/b"],
  );
  assert.equal(
    marginNotes(state.sections.find((section) => section.key === "t-2/b")).length,
    1,
  );
  const html = sheetBody({ state, course: { title: "World" }, count: 2, now: on(6) });
  assert.match(html, /Not “&lt;i&gt;Rome&lt;\/i&gt;\.” It was Song China\./);
  assert.match(html, /1\.1 Who ruled\?<\/b> Takeaway 1a\./);
  assert.match(html, /2 more sections are still in your book/);
});

test("the build refuses a section that could never fold", () => {
  const question = (id) => ({
    id,
    concept: "a",
    choices: ["1", "2"],
    difficulty: "Core",
  });
  const compile = (questions, reserved = []) =>
    compileBook({
      book: { schemaVersion: 1 },
      course: { id: "x" },
      reservedIds: new Set(reserved),
      location: "x/book.js",
      units: [
        {
          unit: { id: "x-1", number: 1, title: "One" },
          topics: [
            {
              lesson: {
                id: "x-1-1",
                code: "1.1",
                title: "Topic",
                sections: [
                  {
                    id: "a",
                    title: "Two words",
                    takeaway: "One line.",
                    blocks: [{ type: "paragraph", text: "Three more words" }],
                  },
                ],
              },
              bank: { questions },
            },
          ],
        },
      ],
    });
  const built = compile([question("q1"), question("q2")]);
  assert.equal(built.words, 5);
  assert.throws(() => compile([question("q1")]), /needs 2 questions/);
  assert.throws(() => compile([question("q1"), question("q2")], ["q2"]), /found 1/);
});

test("every World History section can fold with questions that no test uses", async () => {
  const store = content();
  const { course, book } = await store.page("book", "world");
  assert.equal(course.book.words, book.words);
  assert.equal(bookState(book, [], on(4)).startPages, 71);
  assert.equal(await store.page("book", "chem"), null);

  const { units } = await store.page("course", "world");
  assert.deepEqual(
    book.units.map((unit) => unit.id),
    units.map((unit) => unit.id),
  );
  const topicIds = book.units.flatMap((unit) => unit.topics.map((topic) => topic.id));
  const banks = new Map(
    await Promise.all(
      topicIds.map(async (id) => [id, (await store.page("topic", id)).bank]),
    ),
  );
  for (const topic of book.units.flatMap((unit) => unit.topics)) {
    const questions = new Map(
      banks.get(topic.id).questions.map((question) => [question.id, question]),
    );
    for (const section of topic.sections) {
      const where = `${topic.id}/${section.id}`;
      assert.ok(section.questionIds.length >= QUESTIONS_TO_FOLD, where);
      assert.ok(section.takeaway && section.foldedWords < section.words, where);
      for (const id of section.questionIds) {
        const question = questions.get(id);
        assert.equal(question.concept, section.id, id);
        assert.doesNotMatch(id, /-m\d-/);
        // Each wrong choice has a reason, which becomes the margin note.
        question.choices.forEach((_, index) => {
          if (index !== question.correctAnswer)
            assert.ok(bookAnswer(question, index, 1).note, `${id} choice ${index}`);
        });
      }
    }
  }
  const inBook = new Set(
    book.units
      .flatMap((unit) => unit.topics)
      .flatMap((topic) => topic.sections)
      .flatMap((section) => section.questionIds),
  );
  let onTests = 0;
  for (const unit of units) {
    const { quiz } = await store.page("quiz", unit.practiceTest.id);
    for (const { questionIds } of quiz.selections)
      for (const id of questionIds) {
        onTests += 1;
        assert.ok(!inBook.has(id), `${id} is on a Practice Test`);
      }
  }
  assert.ok(onTests > 100);
});

test("answers are saved, joined with another tab, and not brought back after a reset", async () => {
  const adapter = localAdapter();
  const first = createBookStore({ adapter, courseId: "world" });
  const second = createBookStore({ adapter, courseId: "world" });
  await Promise.all([first.ready, second.ready]);
  await first.add(answer("t-1/a", true, on(4)));
  await second.add(answer("t-1/b", true, on(4, 13)));
  assert.equal(second.answers.length, 2);
  assert.equal(second.failed, false);

  const later = createBookStore({ adapter, courseId: "world" });
  await later.ready;
  assert.equal(later.answers.length, 2);

  await adapter.clearScope("course:world");
  await first.add(answer("t-2/a", true, on(5)));
  assert.equal(first.failed, true);
  const fresh = createBookStore({ adapter, courseId: "world" });
  await fresh.ready;
  assert.deepEqual(fresh.answers, []);

  await fresh.add(answer("t-1/a", true, on(6)));
  await adapter.clearScope("all");
  const empty = createBookStore({ adapter, courseId: "world" });
  await empty.ready;
  assert.deepEqual(empty.answers, []);
});

test("a backup keeps the book, and an import joins the two lists", async () => {
  const adapter = localAdapter();
  const store = createBookStore({ adapter, courseId: "world" });
  await store.ready;
  await store.add(answer("t-1/a", false, on(4), { picked: "Rome", note: "No." }));
  const courses = [{ id: "world", title: "World", status: "ready" }];
  const text = stringifyExport(
    createExportEnvelope(await adapter.list(), {
      categories: ["books"],
      selectedCourseIds: ["world"],
      courses,
    }),
  );
  await store.add(answer("t-1/b", true, on(5)));

  const parsed = parseImportText(text);
  assert.equal(parsed.ok, true, parsed.reason);
  const importInto = async (importId, conflictStrategy) => {
    const plan = planImport(parsed, await adapter.list(), {
      knownCourseIds: ["world"],
      conflictStrategy,
    });
    assert.equal(plan.ok, true, plan.reason);
    const { records, removeRecords } = plan;
    const result = await adapter.commitImport({ importId, records, removeRecords });
    assert.equal(result.ok, true, result.error);
    const after = createBookStore({ adapter, courseId: "world" });
    await after.ready;
    return after.answers;
  };
  const joined = await importInto("one", "keep-both");
  assert.deepEqual(
    joined.map((item) => item.section),
    ["t-1/a", "t-1/b"],
  );
  assert.equal(joined[0].note, "No.");
  const replaced = await importInto("two", "replace");
  assert.deepEqual(
    replaced.map((item) => item.section),
    ["t-1/a"],
  );
});

test("quiz answers count in the book, and an unused book does not load", async () => {
  const store = content();
  const { bank } = await store.page("topic", "world-1-2");
  const engine = createQuizEngine(bank, { now: () => new Date(on(4)).toISOString() });
  const attempt = engine.createAttempt(bank.quizzes[0].id, null, "topic", "test");
  const { id } = attempt.questionSnapshot.questions[0];
  engine.jumpToQuestion(attempt, id);
  const { correctAnswer } = engine.questionForAttempt(attempt, id);
  engine.selectAnswer(attempt, (correctAnswer + 1) % 4, { displayed: false });
  assert.deepEqual(quizAnswers([attempt]), []);
  engine.finish(attempt, { allowBlank: true });
  const question = bank.questions.find((item) => item.id === id);
  const [given, ...others] = quizAnswers([attempt]);
  assert.equal(others.length, 0);
  assert.equal(given.section, `world-1-2/${question.concept}`);
  assert.deepEqual([given.correct, given.at], [false, on(4)]);
  assert.ok(given.note);
  assert.ok(question.choices.includes(given.picked));

  const { course } = await store.page("course", "world");
  const used = await bookStatus({
    content: store,
    adapter: localAdapter(),
    attemptStore: { list: () => [attempt] },
    course,
    now: on(4),
  });
  assert.deepEqual([used.pages, used.started, used.due], [71, true, 0]);
  const unused = await bookStatus({
    content: { page: () => assert.fail("the book loaded") },
    adapter: localAdapter(),
    attemptStore: { list: () => [] },
    course,
  });
  assert.deepEqual([unused.pages, unused.started], [71, false]);
});

test("a check hides the section's text and takeaway until it is answered", async () => {
  const store = content();
  const data = await store.page("book", "world");
  const adapter = localAdapter();
  const saved = createBookStore({ adapter, courseId: "world" });
  await saved.ready;
  const topic = data.book.units[0].topics[1];
  const section = topic.sections[0];
  const { bank } = await store.page("topic", topic.id);
  const question = bank.questions.find((item) => item.id === section.questionIds[0]);
  await saved.add(bookAnswer(question, question.correctAnswer, on(4)));

  const book = (hash) =>
    createBookController({
      content: store,
      data,
      store: saved,
      attemptStore: { list: () => [] },
      route: parseRoute(hash),
      root: { querySelector: () => null },
      clock: () => on(5),
    });
  const checks = (await book("#/book/world?view=check")).page();
  assert.match(checks, /Check 1 of 1/);
  assert.ok(!checks.includes(section.takeaway));
  assert.ok(!checks.includes(question.prompt));
  const reading = (await book(`#/book/world?topic=${topic.id}`)).page();
  assert.match(reading, /The second check is ready, without the page in front of you/);
  const overview = (await book("#/book/world")).page();
  assert.match(overview, /<strong>71<\/strong> pages left/);
  assert.match(overview, /saved only in this browser/);
});
