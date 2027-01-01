// Pages for the book that gets shorter: the overview, one topic of the book, the checks
// that are due, and the one-page sheet (see sheet.js).
import { escapeHtml as esc, arrow, breadcrumbs, link } from "../ui.js";
import { bookStack, pagesLeft } from "./cover.js";
import { flattenQuestion } from "../quiz/free.js";
import { FOLD_AT, WORDS_PER_PAGE, marginNotes, named, quoted } from "./engine.js";

const many = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const plain = (title) => title.replace(/\.$/, "");

// `id` is a course or a test.
export function bookPath(id, params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value),
  ).toString();
  return `/book/${id}${query ? `?${query}` : ""}`;
}

const readPath = (id, section) =>
  bookPath(id, { topic: section.topicId, section: section.id });
const sectionName = (section) => esc(named(section.topicCode, plain(section.title)));

// "today", "tomorrow", or "Thursday, January 7".
export function dayName(at, now) {
  const days = Math.round(
    (new Date(at).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86400000,
  );
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(at);
}
const onDay = (at, now) => {
  const name = dayName(at, now);
  return name.includes(",") ? `on ${name}` : name;
};

function crumbs(material, tail = "") {
  return breadcrumbs([
    ...material.trail,
    ...(tail ? [["Your book", bookPath(material.id)], [tail]] : [["Your book"]]),
  ]);
}

const RULES = [
  "Read a section, and answer one question about it.",
  "Answer another question correctly on a later day, without the page in front of you. The section then folds to its main point.",
  "A folded section returns after a week, and once more three weeks later. Pass both checks, and its last line leaves the book.",
  "If you miss a question, the full page opens again, and the reason is written in its margin.",
];

function rules(material, open) {
  return `<details class="book-rules" ${open ? "open" : ""}><summary>How the book gets shorter</summary>
    <ol>${RULES.map((rule) => `<li>${rule}</li>`).join("")}</ol>
    <p>${esc(material.counted)} A page is ${WORDS_PER_PAGE} words.</p></details>`;
}

const stateName = (section) =>
  section.cleared ? "cleared" : section.folded ? "folded" : "open";

// One mark for each section: a full page, a folded one, or nothing but a dot.
function marks(sections) {
  return `<span class="book-marks" aria-hidden="true">${sections.map((section) => `<i class="is-${stateName(section)}"></i>`).join("")}</span>`;
}

function tally({ open, folded, cleared }) {
  return [
    open ? `${open} open` : "",
    folded ? `${folded} folded` : "",
    cleared ? `${cleared} finished` : "",
  ]
    .filter(Boolean)
    .join(", ");
}

// A unit with only a few folded lines left is not a whole page.
function unitSize({ pages, open, folded }) {
  if (!pages) return "Finished";
  return pages > 1 || open ? many(pages, "page") : many(folded, "line");
}

function contents(material, state) {
  const current = state.next?.unitNumber;
  return state.units
    .map(
      (
        unit,
      ) => `<details class="book-unit" ${unit.number === current ? "open" : ""}><summary><span>${esc(material.unitName(unit))}</span><b>${unitSize(unit)}</b></summary>
      <ul>${unit.topics
        .map(
          (topic) =>
            `<li><a href="#${esc(bookPath(material.id, { topic: topic.id }))}"><span>${topic.code ? `<span class="book-code">${esc(topic.code)}</span> ` : ""}${esc(topic.title)}</span>${marks(topic.sections)}<span class="book-tally">${tally(topic)}</span></a></li>`,
        )
        .join("")}</ul></details>`,
    )
    .join("");
}

function progressLine({ startPages, folded, cleared }) {
  const done = [
    folded ? `${many(folded, "section")} ${folded === 1 ? "is" : "are"} folded` : "",
    cleared
      ? `${folded ? cleared : many(cleared, "section")} ${cleared === 1 ? "is" : "are"} finished`
      : "",
  ].filter(Boolean);
  return `It started at ${many(startPages, "page")}. ${done.length ? `${done.join(", and ")}.` : "No section has folded yet."}`;
}

function overviewHead(material, state, now) {
  const { due, next, started, finished, nextDue } = state;
  const checks = (style) =>
    due.length
      ? link(
          bookPath(material.id, { view: "check" }),
          `Answer ${many(Math.min(due.length, CHECKS_AT_ONCE), "check")} ${arrow}`,
          style,
        )
      : "";
  if (finished)
    return `<h1>You are done with ${esc(material.shortTitle)}</h1>
      <p class="book-lead">${state.pages ? "What is left fits on one page. Print it for the morning of the ${material.exam}, and close the book." : "Every section is finished, and there is nothing left to read. Close the book."}</p>
      <div class="actions">${link(bookPath(material.id, { view: "sheet" }), `Print your one page ${arrow}`, "btn")}${checks("btn secondary")}</div>`;
  const read = next
    ? link(
        readPath(material.id, next),
        `${started ? "Read" : "Start with"} ${sectionName(next)}`,
        due.length ? "btn secondary" : "btn",
      )
    : "";
  return `<h1>Your ${esc(material.shortTitle)} book</h1>
    <p class="book-count"><strong>${state.pages}</strong> ${state.pages === 1 ? "page" : "pages"} left</p>
    <p class="book-lead">${started ? progressLine(state) : `${esc(material.whole)} The book gets shorter each time you show that you know a section, until what is left fits on one page.`}</p>
    <div class="actions">${checks("btn")}${read}</div>
    ${!due.length && nextDue ? `<p class="book-when">${next ? "" : "Nothing is due today. "}The next check opens ${onDay(nextDue, now)}.</p>` : ""}`;
}

// A long list of checks is split up, so that one sitting stays short.
export const CHECKS_AT_ONCE = 10;

export function overviewPage({ material, state, now }) {
  const [copyPath, copyLabel] = material.copy;
  return `<div class="container book-page">${crumbs(material)}
    ${saveWarning(material.failed)}
    <header class="book-head">${bookStack(state)}<div>${overviewHead(material, state, now)}</div></header>
    ${rules(material, !state.started)}
    <section aria-labelledby="book-contents"><h2 id="book-contents" class="list-title">Contents</h2>
      ${contents(material, state)}</section>
    ${
      state.started
        ? `<section class="book-foot" aria-label="Your one page and your saved copy">
      ${state.finished ? "" : `<div><h2>Your one page</h2><p>One printed sheet with the sections that you miss most, and your margin notes. Use it on the morning of the ${material.exam}, even if you have not finished the book.</p>${link(bookPath(material.id, { view: "sheet" }), "See your one page", "text-link")}</div>`}
      <div><h2>Keep a copy</h2><p>This book is saved only in this browser. If you lose this device or clear its data, you lose the book.</p>${link(copyPath, esc(copyLabel), "text-link")}</div>
    </section>`
        : ""
    }
  </div>`;
}

const saveWarning = (failed) =>
  failed
    ? `<p class="note" role="alert">Your last answer could not be saved in this browser. Reload the page before you continue.</p>`
    : "";

// The reason alone can be hard to follow weeks later, so each note can show its question.
function noteQuestion(answer, { material, questions, assets }) {
  const found = questions?.get(answer.questionId);
  if (!found) return "";
  const question = flattenQuestion(found, answer.variant);
  return `<details class="book-note-question"><summary>See the question</summary>${material.renderStimulus(question, assets)}<p>${esc(question.prompt)}</p></details>`;
}

function wrote(answer) {
  if (!answer.picked) return "";
  return answer.typed
    ? `<span>You wrote ${esc(answer.picked)}.</span> `
    : `<span>You chose ${esc(quoted(answer.picked))}</span> `;
}

function notes(section, context) {
  const list = marginNotes(section);
  if (!list.length) return "";
  return `<aside class="book-margin" aria-label="Your margin notes">${list
    .map(
      (answer) =>
        `<div class="book-note"><p>${wrote(answer)}${esc(answer.note)}</p>${noteQuestion(answer, context)}</div>`,
    )
    .join("")}</aside>`;
}

// What the answer did to the book.
function outcome(section, result, now) {
  if (!result.correct)
    return `<p>${result.before.folded ? "The full page is open again, and the reason above is in its margin." : "The reason above is now in the margin of this page."}</p>`;
  if (section.cleared)
    return "<p>This section is finished. Its last line leaves your book.</p>";
  if (section.folded && !result.before.folded)
    return `<p>This section folds ${section.foldedWords < section.words ? `from ${section.words} words to ${section.foldedWords}` : "to its main point"}.</p><p class="book-folding">${esc(section.takeaway)}</p>`;
  const when = onDay(section.due, now);
  return section.folded
    ? `<p>This section stays folded. Its last check opens ${when}.</p>`
    : `<p>One more correct answer folds this section. The next check opens ${when}.</p>`;
}

function feedback({ kind, section, result, now, actions }) {
  return `<div class="answer-feedback ${result.correct ? "" : "wrong"}" tabindex="-1" role="status">
    <h3>${result.correct ? "Correct" : "Incorrect"}</h3>
    ${kind.why(result.asked, result)}
    ${outcome(section, result, now)}
    ${actions ? `<div class="actions">${actions}</div>` : ""}</div>`;
}

export function questionCard({
  material,
  section,
  asked,
  result,
  problem,
  assets,
  now,
  actions,
  label,
}) {
  const { question, promptId } = asked;
  const kind = material.kindOf(question);
  return `<form class="question-card book-question" data-book-question="${esc(section.key)}">
    <p class="question-meta">${label}</p>
    ${material.renderStimulus(question, assets)}
    <h3 id="${esc(promptId)}">${esc(question.prompt)}</h3>
    ${kind.answer(asked, result || problem || {})}
    ${result ? feedback({ kind, section, result, now, actions }) : '<div class="actions"><button type="submit" class="btn">Check answer</button></div>'}
  </form>`;
}

// What stands under the text of an open section.
function underText({ material, section, card, now }) {
  if (card) return card;
  if (section.due <= now)
    return `<div class="book-status"><p>You answered correctly once. The second check is ready, without the page in front of you.</p>${link(bookPath(material.id, { view: "check", section: section.key }), `Answer it ${arrow}`, "btn secondary")}</div>`;
  return `<div class="book-status"><p>You answered correctly once. The second check opens ${onDay(section.due, now)}. Answer it correctly, and this section folds.</p></div>`;
}

function topicSection({ section, card, ...context }) {
  const { material, blocks, assets, now } = context;
  const id = `id="${esc(section.id)}"`;
  const title = esc(plain(section.title));
  const text = () => material.renderText(blocks.get(section.id) || [], assets);
  if (section.cleared && !card)
    return `<section class="book-section is-cleared" ${id}><h2>${title}</h2><p>Finished. ${link(material.lessonPath(section), "Read it in the lesson", "text-link")}</p></section>`;
  if (section.folded && !card)
    return `<section class="book-section is-folded" ${id}><div class="book-text"><h2>${title}</h2><p class="book-takeaway">${esc(section.takeaway)}</p>
      <p class="book-when">${section.due <= now ? `Its next check is ready. ${link(bookPath(material.id, { view: "check", section: section.key }), "Answer it", "text-link")}` : `Its next check opens ${onDay(section.due, now)}.`}</p>
      <details><summary>Open the full section</summary>${text()}</details></div>${notes(section, context)}</section>`;
  return `<section class="book-section" ${id}><div class="book-text"><h2>${title}</h2>${text()}</div>
    <div class="book-side" data-book-live="margin:${esc(section.key)}">${notes(section, context)}</div>
    <div class="book-under" data-book-live="card:${esc(section.key)}">${underText({ material, section, card, now })}</div></section>`;
}

export function topicPage({ material, state, topic, cards, ...context }) {
  const topics = state.units.flatMap((unit) => unit.topics);
  const at = topics.findIndex((item) => item.id === topic.id);
  const [lessonsPath, lessonsLabel] = material.lessons(topic.id);
  const near = (item, label) =>
    item
      ? link(
          bookPath(material.id, { topic: item.id }),
          `<span>${label}</span>${esc(named(item.code, item.title, " "))}`,
        )
      : "<span></span>";
  return `<div class="container book-page">${crumbs(material, topic.code || topic.title)}
    <div data-book-live="head">${saveWarning(material.failed)}
    <header class="book-topic-head"><h1>${esc(topic.title)}</h1>
      <p>${tally(topic)} <span aria-hidden="true">·</span> ${pagesLeft(state.pages)} in the book <span aria-hidden="true">·</span> ${link(lessonsPath, esc(lessonsLabel), "text-link")}</p></header></div>
    <article class="book-paper">${topic.sections
      .map((section) =>
        topicSection({
          ...context,
          material,
          section,
          card: cards.get(section.key) || "",
        }),
      )
      .join("")}</article>
    <nav class="book-near" aria-label="Topics in the book">${near(topics[at - 1], "Previous")}${near(topics[at + 1], "Next")}</nav>
  </div>`;
}

export function checkPage({ material, state, queue, index, card, results, now }) {
  const frame = (content) =>
    `<div class="container book-page book-checks">${crumbs(material, "Checks")}${saveWarning(material.failed)}${content}</div>`;
  if (index < queue.length) {
    const section = queue[index];
    return frame(`<header class="book-topic-head"><h1>Check ${index + 1} of ${queue.length}</h1>
      <p>${esc(material.topicName(section.topicCode, section.topicTitle))}</p></header>${card}`);
  }
  const back = link(bookPath(material.id), "Back to your book", "btn secondary");
  if (!results.length)
    return frame(`<header class="book-topic-head"><h1>No check is due</h1>
      <p>${state.nextDue ? `The next one opens ${onDay(state.nextDue, now)}.` : "Read a section and answer its question first."}</p></header><div class="actions">${back}</div>`);
  const count = (test) => results.filter(test).length;
  const folded = count((item) => item.correct && item.before.right === FOLD_AT - 1);
  const opened = results.filter((item) => !item.correct);
  const more = Math.min(state.due.length, CHECKS_AT_ONCE);
  return frame(`<header class="book-topic-head"><h1>${pagesLeft(state.pages)}</h1>
      <p>${many(results.length, "check")} answered.${folded ? ` ${many(folded, "section")} folded.` : ""}${opened.length ? ` ${opened.length === 1 ? "This page is" : "These pages are"} open to read again:` : ""}</p></header>
    ${opened.length ? `<ul class="book-again">${opened.map((item) => `<li>${link(readPath(material.id, item.section), sectionName(item.section))}</li>`).join("")}</ul>` : ""}
    <div class="actions">${more ? `<button type="button" class="btn" data-book-action="more">Answer ${more} more</button>` : ""}${back}</div>
    ${!more && state.nextDue ? `<p class="book-when">Nothing else is due today. The next check opens ${onDay(state.nextDue, now)}.</p>` : ""}`);
}

export { crumbs };
