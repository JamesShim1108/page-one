// Every AP course, PSAT, and SAT has a book that gets shorter. These tests load each book
// the way the page does, and check that a student could finish it.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { QUESTIONS_TO_FOLD } from "../scripts/lib/book.mjs";
import { courseMaterial } from "../docs/app/book/course-material.js";
import { bookState, pagesFor } from "../docs/app/book/engine.js";
import { missOf } from "../docs/app/book/grading.js";
import { testMaterial } from "../docs/app/book/test-material.js";
import { createContentStore } from "../docs/app/content-store.js";
import { isFree } from "../docs/app/quiz/free.js";
import { createProgressStore } from "../docs/app/test-prep/progress.js";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../docs/generated/${path}`, import.meta.url)));
const catalog = await read("catalog.json");
const store = createContentStore({ fetchJson: read });
const ready = catalog.courses.filter((course) => course.status === "ready");

const sectionsOf = (book) =>
  book.units.flatMap((unit) => unit.topics).flatMap((topic) => topic.sections);

// The reason that the margin shows after each possible miss.
function everyMissHasAReason(question) {
  if (isFree(question))
    for (const variant of question.variants)
      assert.ok(variant.solution.join(""), question.id);
  else if (question.format === "grid-in")
    assert.ok(missOf(question, "1").note, question.id);
  else
    question.choices.forEach((_, index) => {
      if (index !== question.correctAnswer)
        assert.ok(missOf(question, index).note, `${question.id} choice ${index}`);
    });
}

async function checkBook(material, book) {
  assert.equal(
    book.words,
    sectionsOf(book).reduce((sum, section) => sum + section.words, 0),
  );
  for (const topic of book.units.flatMap((unit) => unit.topics)) {
    const { blocks, questions } = await material.readTopic(topic.id);
    const byId = new Map(questions.map((question) => [question.id, question]));
    for (const section of topic.sections) {
      const where = `${topic.id}/${section.id}`;
      assert.ok(blocks.get(section.id)?.length, `${where} has no reading`);
      assert.ok(section.takeaway, `${where} has no main point`);
      assert.ok(section.foldedWords <= section.words, `${where} grows when it folds`);
      let different = 0;
      for (const id of section.questionIds) {
        const question = byId.get(id);
        assert.ok(question, `${id} did not load`);
        assert.deepEqual(
          [question.topicId, question.concept],
          [topic.id, section.id],
          id,
        );
        different += question.variants?.length || 1;
        everyMissHasAReason(question);
      }
      assert.ok(different >= QUESTIONS_TO_FOLD, `${where} could never fold`);
    }
  }
}

test("every AP course that is ready has a book, and so does every PSAT and SAT", () => {
  assert.ok(ready.length >= 17);
  for (const { id, book } of [...ready, ...catalog.tests])
    assert.ok(book?.words > 300 && book.sections > 20, id);
  assert.deepEqual(
    catalog.tests.map(({ id }) => id),
    ["psat89", "psat10", "psatnmsqt", "sat"],
  );
});

test("a course without lessons has no book", async () => {
  const coming = catalog.courses.find((course) => course.status !== "ready");
  assert.equal(coming.book, undefined);
  assert.equal(await store.page("book", coming.id), null);
});

for (const { id, book: listed } of ready)
  test(`the ${id} book can be read to the end, with questions that no test uses`, async () => {
    const { course, book } = await store.page("book", id);
    assert.equal(book.words, listed.words);
    assert.equal(bookState(book, [], 1).startPages, pagesFor(listed.words));
    const { units } = await store.page("course", id);
    assert.deepEqual(
      book.units.map((unit) => unit.id),
      units.filter((unit) => unit.topicCount).map((unit) => unit.id),
    );
    const material = courseMaterial({
      content: store,
      course,
      store: {},
      attemptStore: { list: () => [] },
    });
    await checkBook(material, book);

    // A student who meets a question in the book should not meet it again on a test.
    const inBook = new Set(sectionsOf(book).flatMap((section) => section.questionIds));
    for (const question of inBook) assert.doesNotMatch(question, /-m\d-/);
    for (const unit of units.filter(({ practiceTest }) => practiceTest)) {
      const { quiz } = await store.page("quiz", unit.practiceTest.id);
      for (const question of quiz.selections.flatMap(({ questionIds }) => questionIds)) {
        assert.ok(!inBook.has(question), `${question} is on a Practice Test`);
      }
    }
  });

for (const { id, book: listed } of catalog.tests)
  test(`the ${id} book can be read to the end`, async () => {
    const { test: details, book } = await store.page("book", id);
    assert.equal(book.words, listed.words);
    const skills = details.sections
      .flatMap((section) => section.domains)
      .flatMap((domain) => domain.skills)
      .map((skill) => skill.id);
    const inBook = sectionsOf(book).map((section) => section.id);
    for (const skill of skills) assert.ok(inBook.includes(skill), skill);
    const progress = createProgressStore({ storage: null });
    await checkBook(testMaterial({ content: store, test: details, progress }), book);
  });
