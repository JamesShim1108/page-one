import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createContentStore } from "../docs/app/content-store.js";
import { createQuizEngine } from "../docs/app/quiz/engine.js";
import { createAttemptStore } from "../docs/app/quiz/store.js";
import { attemptPath } from "../docs/app/history.js";
import { parseRoute } from "../docs/app/router.js";
import {
  createProgressStore,
  emptyProgress,
  missCount,
  recordAnswer,
} from "../docs/app/test-prep/progress.js";
import { cleanProgress } from "../docs/app/test-prep/transfer.js";
import { createTestPrepSession } from "../docs/app/test-prep/session.js";
import { rankSections, weakRecords, weakTestIds } from "../docs/app/weak-spots/rank.js";
import { courseRecords, testRecords } from "../docs/app/weak-spots/records.js";
import {
  createWeakSpotsController,
  latestScope,
} from "../docs/app/weak-spots/controller.js";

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

// Takes a quiz and answers each question in `right` or `wrong`. Others stay blank.
let clock = Date.parse("2026-12-01T12:00:00Z");
function take(bank, quizId, { right = [], wrong = [], mode = "test", finish = true }) {
  const engine = createQuizEngine(bank, {
    now: () => new Date((clock += 60_000)).toISOString(),
  });
  const attempt = engine.createAttempt(quizId, null, "topic", mode);
  for (const id of [...right, ...wrong]) {
    engine.jumpToQuestion(attempt, id);
    const { correctAnswer } = engine.questionForAttempt(attempt, id);
    const choice = right.includes(id) ? correctAnswer : (correctAnswer + 1) % 4;
    engine.selectAnswer(attempt, choice, { displayed: false });
    if (mode === "practice") engine.revealAnswer(attempt);
  }
  if (finish) engine.finish(attempt, { allowBlank: true });
  return attempt;
}

const record = (id, values) => ({
  id,
  topicId: "t",
  sectionId: "a",
  answers: 1,
  misses: 1,
  streak: 0,
  lastMissed: 1,
  ...values,
});

test("a practice test holds only missed questions, the most missed first", () => {
  const records = [
    record("once"),
    record("never", { misses: 0, streak: 1 }),
    record("often", { answers: 5, misses: 4 }),
    record("learned", { answers: 5, misses: 3, streak: 2 }),
    record("half-learned", { answers: 3, misses: 2, streak: 1 }),
  ];
  assert.deepEqual(weakTestIds(records), ["often", "half-learned", "once"]);
  assert.deepEqual(weakTestIds(records, 1), ["often"]);
});

test("sections rank by how often they are missed, and small samples rank lower", () => {
  const sections = ["a", "b", "c", "d"].map((id) => ({ id, topicId: "t", title: id }));
  const ranked = rankSections(sections, [
    record("q1"),
    record("q2", { sectionId: "b", answers: 10, misses: 8 }),
    record("q3", { sectionId: "c", misses: 0, streak: 1 }),
  ]);
  assert.deepEqual(
    ranked.work.map((row) => row.id),
    ["b", "a"],
  );
  assert.deepEqual(
    ranked.well.map((row) => row.id),
    ["c"],
  );
  assert.deepEqual(
    ranked.untried.map((row) => row.id),
    ["d"],
  );
});

test("course records count graded answers and never leak an open test", async () => {
  const bank = await read("bio/banks/bio-1-1.json");
  const quiz = bank.quizzes.find((item) => item.quizType === "topic");
  const [first, second, blank] = quiz.questionIds;
  const attempts = [
    take(bank, quiz.id, { wrong: [first], right: [second] }),
    take(bank, quiz.id, { wrong: [first], mode: "practice", finish: false }),
    take(bank, quiz.id, { wrong: [second], finish: false }),
  ];
  const records = new Map(courseRecords(attempts).map((item) => [item.id, item]));
  assert.equal(records.get(first).misses, 2);
  assert.equal(records.get(second).misses, 0, "an open test is not graded yet");
  assert.equal(records.has(blank), false, "a blank is not a miss");
  attempts.push(
    take(bank, quiz.id, { right: [first] }),
    take(bank, quiz.id, { right: [first] }),
  );
  assert.deepEqual(weakRecords(courseRecords(attempts.toReversed())), []);
});

test("SAT misses are counted, survive a transfer, and older records still work", () => {
  let progress = emptyProgress();
  const item = { id: "q", skillId: "math-circles", difficulty: "easy" };
  for (const correct of [false, true, false])
    progress = recordAnswer(progress, item, { correct, now: 1000 });
  assert.equal(progress.items.q.misses, 2);
  assert.equal(cleanProgress(progress).items.q.misses, 2);
  assert.equal(missCount({ correct: false }), 1);
  assert.equal(missCount({ correct: true }), 0);
  assert.equal(
    "misses" in
      cleanProgress({
        ...progress,
        items: { q: { skill: "math-circles", tries: 1, correct: false } },
      }).items.q,
    false,
  );
});

async function weakPage(attemptStore, hash) {
  const visited = [];
  const controller = await createWeakSpotsController({
    content: content(),
    attemptStore,
    route: parseRoute(hash),
    navigate: (path) => visited.push(path),
  });
  return { controller, visited };
}

test("each topic of a course has a tab, and its test uses only missed questions", async () => {
  const bank = await read("bio/banks/bio-1-1.json");
  const quiz = bank.quizzes.find((item) => item.quizType === "topic");
  const wrong = quiz.questionIds.slice(0, 2);
  const storage = memoryStorage();
  const store = createAttemptStore(() => storage);
  store.save(take(bank, quiz.id, { wrong, right: quiz.questionIds.slice(2) }));

  const { controller, visited } = await weakPage(
    store,
    "#/weak-spots?course=bio&topic=bio-1-1",
  );
  const html = controller.page();
  const ledger = await read("bio/custom-practice.json");
  for (const { topicId } of ledger.pools)
    assert.ok(html.includes(`course=bio&amp;topic=${topicId}"`), topicId);
  assert.match(html, /Sections to review/);
  const missed = bank.questions.find((question) => question.id === wrong[0]);
  assert.ok(
    html.includes(
      bank.concepts[missed.concept].title.replace(/\.$/, "").replace(/'/g, "&#39;"),
    ),
  );

  controller.click({
    target: { closest: () => ({ dataset: { weakStart: "test" } }) },
  });
  const [path] = visited;
  const opened = await weakPage(store, `#${path}`);
  const attempt = store.list({ status: "active" })[0];
  assert.deepEqual([...attempt.orderedQuestionIds].sort(), [...wrong].sort());
  assert.equal(attempt.feedbackMode, "test");
  assert.match(opened.controller.page(), /Question 1/);
  assert.doesNotMatch(opened.controller.page(), /Print preview|Share this quiz/);
  assert.equal(attemptPath(attempt), path);

  const other = await weakPage(store, "#/weak-spots?course=bio&topic=bio-1-2");
  assert.match(other.controller.page(), /No answers yet/);
});

test("questions missed in a multiple-choice set can be practiced again", async () => {
  const bank = await read("precalculus/mcq/precalculus-1-11.json");
  const [quiz] = bank.quizzes;
  const store = createAttemptStore(() => memoryStorage());
  const wrong = [quiz.questionIds[0]];
  store.save(take(bank, quiz.id, { wrong }));
  const { controller } = await weakPage(store, "#/weak-spots?course=precalculus");
  assert.match(controller.page(), /1 question that you previously missed/);
});

test("a question that was removed from the site is left out", async () => {
  const bank = structuredClone(await read("bio/banks/bio-1-1.json"));
  const quiz = bank.quizzes.find((item) => item.quizType === "topic");
  bank.questions.find((question) => question.id === quiz.questionIds[0]).id = "bio-gone";
  quiz.questionIds[0] = "bio-gone";
  const store = createAttemptStore(() => memoryStorage());
  store.save(take(bank, quiz.id, { wrong: ["bio-gone"] }));
  const { controller } = await weakPage(store, "#/weak-spots?course=bio");
  assert.doesNotMatch(controller.page(), /data-weak-start/);
});

test("every PSAT and SAT test has a tab for each domain", async () => {
  const { tests } = await read("test-prep/index.json");
  const store = createAttemptStore(() => memoryStorage());
  for (const entry of tests) {
    const { controller } = await weakPage(store, `#/weak-spots?course=${entry.id}`);
    const html = controller.page();
    for (const section of entry.sections)
      for (const domain of section.domains)
        assert.ok(html.includes(`topic=${domain.id}"`), `${entry.id} ${domain.id}`);
  }
});

test("an SAT retest asks only missed questions and scores them at the end", async () => {
  const page = await content().page("test-practice", "sat");
  const progress = createProgressStore({ storage: memoryStorage(), now: () => 5000 });
  const algebra = page.items.filter(
    (item) => item.domainId === "math-algebra" && item.tests.includes("sat"),
  );
  const elsewhere = page.items.find((item) => item.sectionId === "rw");
  const missed = algebra.slice(0, 3);
  for (const item of [...missed, elsewhere]) progress.record(item, { correct: false });
  progress.record(algebra[3], { correct: true });
  assert.equal(testRecords(page.items, page.test, progress.value).length, 5);

  const session = createTestPrepSession({
    ...page,
    params: new URLSearchParams("mode=retest&domain=math-algebra"),
    repaint: () => {},
    progress,
  });
  assert.deepEqual(
    session.debug().ids.toSorted(),
    missed.map((item) => item.id).toSorted(),
  );
  assert.doesNotMatch(session.page(), /answer-feedback|role="timer"/);
  for (const id of session.debug().ids) {
    const item = missed.find((entry) => entry.id === id);
    session.setResponse(item.answer || item.acceptedAnswers[0]);
    session.act("next");
  }
  session.act("submit");
  assert.match(session.page(), /3 of 3 correct/);
  assert.doesNotMatch(session.page(), /Practice estimate/);
  session.act("restart");
  assert.equal(session.debug().ids.length, 3, "one right answer is not enough to leave");
});

test("the page opens on the course or test used last", () => {
  const attempts = [{ courseId: "bio", completedAt: "2026-12-01T00:00:00Z" }];
  const sat = { items: { q: { last: Date.parse("2026-12-02T00:00:00Z") } } };
  assert.equal(latestScope(attempts, emptyProgress()), "bio");
  assert.equal(latestScope(attempts, sat), "sat");
  assert.equal(latestScope([], emptyProgress()), "");
});

test("history links to the saved place of a short session", () => {
  const path = attemptPath({
    quizId: "session-x",
    attemptId: "a1",
    status: "complete",
    provenance: {
      kind: "custom-session",
      sessionConfig: { courseId: "bio", topicIds: ["bio-1-1"], count: 5 },
    },
  });
  assert.match(path, /^\/session\?course=bio&topics=bio-1-1.*attempt=a1&view=results$/);
});
