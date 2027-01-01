// How far a book has come, for the home page and the page of its course or test.
import { createProgressStore } from "../test-prep/progress.js";
import { answersForTest } from "../test-prep/answer-list.js";
import { bookState, joinAnswers, pagesFor } from "./engine.js";
import { createBookStore, quizAnswers } from "./store.js";

// `owner` is the catalog entry of a course, or a test in the PSAT/SAT index.
async function summary({ content, owner, answers, now }) {
  // Most visitors have not opened a book, and they should not wait for one to load.
  if (!answers.length) {
    const pages = pagesFor(owner.book.words);
    return { pages, startPages: pages, started: false, finished: false, due: 0 };
  }
  const { book } = await content.page("book", owner.id);
  const state = bookState(book, answers, now);
  return {
    pages: state.pages,
    startPages: state.startPages,
    started: state.started,
    finished: state.finished,
    due: state.due.length,
  };
}

export async function bookStatus({
  content,
  adapter,
  attemptStore,
  course,
  now = Date.now(),
}) {
  if (!course?.book) return null;
  const store = createBookStore({ adapter, courseId: course.id });
  await store.ready;
  const quizzes = quizAnswers(attemptStore.list({ courseId: course.id }));
  const answers = joinAnswers(quizzes, store.answers);
  return summary({ content, owner: course, answers, now });
}

export async function testBookStatus({
  content,
  test,
  progress = createProgressStore(),
  now = Date.now(),
}) {
  if (!test?.book) return null;
  const answers = progress.answers.length ? answersForTest(test, progress.answers) : [];
  return summary({ content, owner: test, answers, now });
}
