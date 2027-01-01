// How far the book of one course has come, for the home page and the course page.
import { bookState, joinAnswers, pagesFor } from "./engine.js";
import { createBookStore, quizAnswers } from "./store.js";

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
  const answers = joinAnswers(
    quizAnswers(attemptStore.list({ courseId: course.id })),
    store.answers,
  );
  // Most visitors have not opened a book, and they should not wait for one to load.
  if (!answers.length) {
    const pages = pagesFor(course.book.words);
    return { pages, startPages: pages, started: false, finished: false, due: 0 };
  }
  const { book } = await content.page("book", course.id);
  const state = bookState(book, answers, now);
  return {
    pages: state.pages,
    startPages: state.startPages,
    started: state.started,
    finished: state.finished,
    due: state.due.length,
  };
}
