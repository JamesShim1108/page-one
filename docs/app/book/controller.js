// The book that gets shorter, for one course. The page in the address decides what shows:
// the overview, one topic, the checks that are due, or the one-page sheet.
import { bookState, choiceOrder, chooseQuestion, joinAnswers } from "./engine.js";
import { mountSheet, sheetPage } from "./sheet.js";
import { bookAnswer, quizAnswers } from "./store.js";
import {
  CHECKS_AT_ONCE,
  bookPath,
  checkPage,
  overviewPage,
  questionCard,
  topicPage,
} from "./views.js";
import { link } from "../ui.js";

export async function createBookController({
  content,
  data: { course, book },
  store,
  attemptStore,
  route,
  repaint = () => {},
  root = globalThis.document,
  clock = Date.now,
}) {
  await store.ready;
  const quizzes = quizAnswers(attemptStore.list({ courseId: course.id }));
  const read = () => bookState(book, joinAnswers(quizzes, store.answers), clock());
  const find = (state, key) => state.sections.find((section) => section.key === key);
  const view = route.params.get("view") || "";
  const topicId = route.params.get("topic") || "";

  // Questions stay on the page after an answer until the student goes on.
  const results = new Map();
  const questions = new Map();
  let assets = {};
  const keep = (bank) => {
    for (const question of bank?.questions || []) questions.set(question.id, question);
    Object.assign(assets, bank?.assets || {});
  };

  let lesson = null;
  let queue = [];
  let index = 0;
  async function fillQueue(only = "") {
    const { due } = read();
    const wanted = due.filter((section) => section.key === only);
    queue = (wanted.length ? wanted : due).slice(0, CHECKS_AT_ONCE);
    index = 0;
    results.clear();
    const topics = [...new Set(queue.map((section) => section.topicId))];
    if (!topics.length) return;
    const { banks } = await content.sessionContent(course.id, topics);
    banks.forEach(keep);
  }

  const known = read()
    .units.flatMap((unit) => unit.topics)
    .some((topic) => topic.id === topicId);
  if (known) {
    const page = await content.page("topic", topicId);
    lesson = page.lesson;
    assets = { ...page.assets };
    keep(page.bank);
  } else if (view === "check") await fillQueue(route.params.get("section") || "");

  // The same answers always give the same question and the same order of choices, so a
  // page can be drawn again without changing what the student sees.
  function ask(section) {
    const question = questions.get(chooseQuestion(section));
    if (!question) return null;
    const turn = section.answers.filter(
      (answer) => answer.questionId === question.id,
    ).length;
    return {
      question,
      order: choiceOrder(question.id, question.choices.length, turn),
    };
  }

  function card(section, label, actions) {
    const result = results.get(section.key);
    const asked = result || ask(section);
    if (!asked)
      return `<p class="practice-unavailable" role="status">This question could not load. <button type="button" class="text-button" data-action="retry-load">Try again</button></p>`;
    return questionCard({
      section,
      asked,
      result,
      assets,
      now: clock(),
      label,
      actions: result ? actions(result) : "",
    });
  }

  const again = (section, label) =>
    `<button type="button" class="btn secondary" data-book-action="again" data-section="${section.key}">${label}</button>`;

  function topicView(state) {
    const topic = state.units
      .flatMap((unit) => unit.topics)
      .find((item) => item.id === topicId);
    const cards = new Map(
      topic.sections
        // A section that was answered on this visit keeps its result in view.
        .filter((section) => section.right === 0 || results.has(section.key))
        .map((section) => [
          section.key,
          card(section, "One question about this section", (result) =>
            result.correct ? "" : again(section, "Try another question"),
          ),
        ]),
    );
    return topicPage({
      course,
      state,
      topic,
      lesson,
      assets,
      cards,
      now: clock(),
      failed: store.failed,
    });
  }

  function checkView(state) {
    const section = queue[index] && find(state, queue[index].key);
    const last = index === queue.length - 1;
    const next = `<button type="button" class="btn" data-book-action="next">${last ? "Finish" : "Next check"}</button>`;
    return checkPage({
      course,
      state,
      queue,
      index,
      results: [...results.values()],
      card: section
        ? card(section, "Answer without looking at the page", (result) =>
            result.correct
              ? next
              : `${next}${link(bookPath(course.id, { topic: section.topicId, section: section.id }), "Read the section", "btn secondary")}`,
          )
        : "",
      now: clock(),
      failed: store.failed,
    });
  }

  function page() {
    const state = read();
    if (known) return topicView(state);
    if (view === "check") return checkView(state);
    if (view === "sheet") return sheetPage({ course, state });
    return overviewPage({ course, state, now: clock(), failed: store.failed });
  }

  function show(selector) {
    repaint();
    const element = root.querySelector?.(selector);
    if (!element) return;
    element.setAttribute("tabindex", "-1");
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: "nearest" });
  }

  function submit(event) {
    const form = event.target.closest?.("[data-book-question]");
    if (!form) return false;
    event.preventDefault();
    const key = form.dataset.bookQuestion;
    const chosen = form.querySelector('input[name="book-choice"]:checked');
    if (!chosen || results.has(key)) return true;
    const section = find(read(), key);
    const asked = ask(section);
    const choice = Number(chosen.value);
    const answer = bookAnswer(asked.question, choice, clock());
    results.set(key, {
      ...asked,
      choice,
      section,
      correct: answer.correct,
      before: { right: section.right, folded: section.folded },
    });
    // The list changes at once, and the page is drawn again only if the save fails.
    store.add(answer).then(() => {
      if (store.failed) repaint();
    });
    show("#book-feedback");
    return true;
  }

  function click(event) {
    const button = event.target.closest?.("[data-book-action]");
    if (!button) return false;
    const { bookAction, section } = button.dataset;
    if (bookAction === "print") globalThis.print();
    else if (bookAction === "again") {
      results.delete(section);
      show(`[data-book-question="${section}"]`);
    } else if (bookAction === "next") {
      index += 1;
      show("h1");
      globalThis.scrollTo?.({ top: 0 });
    } else if (bookAction === "more") {
      button.disabled = true;
      fillQueue().then(() => show("h1"), repaint);
    }
    return true;
  }

  return {
    title: known
      ? `${lesson.title} · ${course.shortTitle} book`
      : `Your ${course.shortTitle} book`,
    page,
    enhance: () =>
      view === "sheet" && !known
        ? mountSheet(root, { course, state: read(), now: clock() })
        : () => {},
    submit,
    change: () => false,
    click,
  };
}
