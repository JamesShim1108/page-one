// The book that gets shorter, for one course or one test. The page in the address decides
// what shows: the overview, one topic, the checks that are due, or the one-page sheet.
// `material` is the course or the test (see course-material.js and test-material.js).
import { bookState, chooseQuestion } from "./engine.js";
import { mountSheet, sheetPage } from "./sheet.js";
import {
  CHECKS_AT_ONCE,
  bookPath,
  checkPage,
  overviewPage,
  questionCard,
  topicPage,
} from "./views.js";
import { refreshMathKeys } from "../mathkeys/keys.js";
import { link } from "../ui.js";

export async function createBookController({
  material,
  book,
  route,
  repaint = () => {},
  root = globalThis.document,
  clock = Date.now,
}) {
  await material.ready;
  const read = () => bookState(book, material.answers(), clock());
  const find = (state, key) => state.sections.find((section) => section.key === key);
  const view = route.params.get("view") || "";
  const topicId = route.params.get("topic") || "";

  // Questions stay on the page after an answer until the student goes on.
  const results = new Map();
  const problems = new Map();
  const questions = new Map();
  let assets = {};
  const keep = (loaded) => {
    for (const question of loaded.questions) questions.set(question.id, question);
    assets = { ...assets, ...loaded.assets };
  };

  let blocks = new Map();
  let queue = [];
  let index = 0;
  async function fillQueue(only = "") {
    const { due } = read();
    const wanted = due.filter((section) => section.key === only);
    queue = (wanted.length ? wanted : due).slice(0, CHECKS_AT_ONCE);
    index = 0;
    results.clear();
    const topics = [...new Set(queue.map((section) => section.topicId))];
    if (topics.length) keep(await material.readQuestions(topics));
  }

  const known = read()
    .units.flatMap((unit) => unit.topics)
    .find((topic) => topic.id === topicId);
  if (known) {
    const loaded = await material.readTopic(topicId);
    blocks = loaded.blocks;
    keep(loaded);
  } else if (view === "check") await fillQueue(route.params.get("section") || "");

  // The same answers always give the same question, the same order of choices, and the same
  // numbers, so a page can be drawn again without changing what the student sees.
  function ask(section) {
    const question = questions.get(chooseQuestion(section));
    return question
      ? {
          ...material.kindOf(question).prepare(question, section),
          promptId: `book-prompt-${section.id}`,
        }
      : null;
  }

  function card(section, label, actions) {
    const result = results.get(section.key);
    const asked = result?.asked || ask(section);
    if (!asked)
      return `<p class="practice-unavailable" role="status">This question could not load. <button type="button" class="text-button" data-action="retry-load">Try again</button></p>`;
    return questionCard({
      material,
      section,
      asked,
      result,
      problem: problems.get(section.key),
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
      material,
      state,
      topic,
      blocks,
      questions,
      assets,
      cards,
      now: clock(),
    });
  }

  function checkView(state) {
    const section = queue[index] && find(state, queue[index].key);
    const last = index === queue.length - 1;
    const next = `<button type="button" class="btn" data-book-action="next">${last ? "Finish" : "Next check"}</button>`;
    return checkPage({
      material,
      state,
      queue,
      index,
      results: [...results.values()],
      card: section
        ? card(section, "Answer without looking at the page", (result) =>
            result.correct
              ? next
              : `${next}${link(bookPath(material.id, { topic: section.topicId, section: section.id }), "Read the section", "btn secondary")}`,
          )
        : "",
      now: clock(),
    });
  }

  function page() {
    const state = read();
    if (known) return topicView(state);
    if (view === "check") return checkView(state);
    if (view === "sheet") return sheetPage({ material, state });
    return overviewPage({ material, state, now: clock() });
  }

  // On a topic page only the parts that an answer changes are drawn again. The other cards
  // keep what the student typed, and worked examples keep the steps that are open.
  function redraw(key = "") {
    const live = (from, name) =>
      [...(from.querySelectorAll?.("[data-book-live]") || [])].find(
        (part) => part.dataset.bookLive === name,
      );
    if (!known || !live(root, `card:${key}`)) return repaint();
    const fresh = root.createElement("template");
    fresh.innerHTML = page();
    for (const name of ["head", `margin:${key}`, `card:${key}`])
      live(root, name)?.replaceWith(live(fresh.content, name));
    refreshMathKeys();
  }

  function show(selector, key = "") {
    redraw(key);
    const element = root.querySelector?.(selector);
    if (!element) return;
    if (!element.matches("input, button")) element.setAttribute("tabindex", "-1");
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: "nearest" });
  }

  function submit(event) {
    const form = event.target.closest?.("[data-book-question]");
    if (!form) return false;
    event.preventDefault();
    const key = form.dataset.bookQuestion;
    if (results.has(key)) return true;
    const here = `[data-book-question="${key}"]`;
    const section = find(read(), key);
    const asked = ask(section);
    const kind = material.kindOf(asked.question);
    const given = kind.read(form, asked);
    if (given === null) return true;
    const { correct, problem } = kind.check(asked, given);
    if (problem) {
      problems.set(key, { given, problem });
      show(`${here} [data-needs-fix], ${here} [role="alert"]`, key);
      return true;
    }
    problems.delete(key);
    results.set(key, {
      asked,
      given,
      section,
      correct,
      before: { right: section.right, folded: section.folded },
    });
    // The list changes at once, and the page is drawn again only if the save fails.
    material.save(asked.question, given, clock()).then(() => {
      if (material.failed) redraw(key);
    });
    show(`${here} .answer-feedback`, key);
    return true;
  }

  function click(event) {
    if (material.click?.(event)) return true;
    const button = event.target.closest?.("[data-book-action]");
    if (!button) return false;
    const { bookAction, section } = button.dataset;
    if (bookAction === "print") globalThis.print();
    else if (bookAction === "again") {
      results.delete(section);
      show(`[data-book-question="${section}"]`, section);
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
      ? `${known.title} · ${material.shortTitle} book`
      : `Your ${material.shortTitle} book`,
    page,
    enhance: () =>
      view === "sheet" && !known
        ? mountSheet(root, { material, state: read(), now: clock() })
        : () => {},
    submit,
    change: () => false,
    click,
  };
}
