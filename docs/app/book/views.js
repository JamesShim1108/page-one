// Pages for the book that gets shorter: the overview, one topic of the book, the checks
// that are due, and the one-page sheet (see sheet.js).
import { escapeHtml as esc, arrow, breadcrumbs, link } from "../ui.js";
import { renderBlocks } from "../blocks.js";
import { bookText } from "../typography.js";
import { bookStack, pagesLeft } from "./cover.js";
import { FOLD_AT, WORDS_PER_PAGE, marginNotes } from "./engine.js";

const many = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const plain = (title) => title.replace(/\.$/, "");

export function bookPath(courseId, params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value),
  ).toString();
  return `/book/${courseId}${query ? `?${query}` : ""}`;
}

const readPath = (courseId, section) =>
  bookPath(courseId, { topic: section.topicId, section: section.id });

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

function crumbs(course, tail = "") {
  return breadcrumbs([
    ["Courses", "/courses"],
    [course.shortTitle, `/course/${course.id}`],
    ...(tail ? [["Your book", bookPath(course.id)], [tail]] : [["Your book"]]),
  ]);
}

const RULES = [
  "Read a section, and answer one question about it.",
  "Answer another question correctly on a later day, without the page in front of you. The section then folds to one sentence.",
  "A folded section returns after a week, and once more three weeks later. Pass both checks, and its last line leaves the book.",
  "If you miss a question, the full page opens again, and the reason is written in its margin.",
];

function rules(course, open) {
  return `<details class="book-rules" ${open ? "open" : ""}><summary>How the book gets shorter</summary>
    <ol>${RULES.map((rule) => `<li>${rule}</li>`).join("")}</ol>
    <p>${esc(course.shortTitle)} quizzes on this site count in the same way. A page is ${WORDS_PER_PAGE} words.</p></details>`;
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

function contents(course, state) {
  const current = state.next?.unitNumber;
  return state.units
    .map(
      (
        unit,
      ) => `<details class="book-unit" ${unit.number === current ? "open" : ""}><summary><span>Unit ${unit.number}. ${esc(unit.title)}</span><b>${unitSize(unit)}</b></summary>
      <ul>${unit.topics
        .map(
          (topic) =>
            `<li><a href="#${esc(bookPath(course.id, { topic: topic.id }))}"><span><span class="book-code">${esc(topic.code)}</span> ${esc(topic.title)}</span>${marks(topic.sections)}<span class="book-tally">${tally(topic)}</span></a></li>`,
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

function overviewHead(course, state, now) {
  const { due, next, started, finished, nextDue } = state;
  const checks = (style) =>
    due.length
      ? link(
          bookPath(course.id, { view: "check" }),
          `Answer ${many(Math.min(due.length, CHECKS_AT_ONCE), "check")} ${arrow}`,
          style,
        )
      : "";
  if (finished)
    return `<h1>You are done with ${esc(course.shortTitle)}</h1>
      <p class="book-lead">${state.pages ? "What is left fits on one page. Print it for the morning of the exam, and close the book." : "Every section is finished, and there is nothing left to read. Close the book."}</p>
      <div class="actions">${link(bookPath(course.id, { view: "sheet" }), `Print your one page ${arrow}`, "btn")}${checks("btn secondary")}</div>`;
  const read = next
    ? link(
        readPath(course.id, next),
        `${started ? "Read" : "Start with"} ${esc(next.topicCode)}, ${esc(plain(next.title))}`,
        due.length ? "btn secondary" : "btn",
      )
    : "";
  return `<h1>Your ${esc(course.shortTitle)} book</h1>
    <p class="book-count"><strong>${state.pages}</strong> ${state.pages === 1 ? "page" : "pages"} left</p>
    <p class="book-lead">${started ? progressLine(state) : "This is all the reading in the course. It gets shorter each time you show that you know a section, until what is left fits on one page."}</p>
    <div class="actions">${checks("btn")}${read}</div>
    ${!due.length && nextDue ? `<p class="book-when">${next ? "" : "Nothing is due today. "}The next check opens ${onDay(nextDue, now)}.</p>` : ""}`;
}

// A long list of checks is split up, so that one sitting stays short.
export const CHECKS_AT_ONCE = 10;

export function overviewPage({ course, state, now, failed }) {
  return `<div class="container book-page">${crumbs(course)}
    ${saveWarning(failed)}
    <header class="book-head">${bookStack(state)}<div>${overviewHead(course, state, now)}</div></header>
    ${rules(course, !state.started)}
    <section aria-labelledby="book-contents"><h2 id="book-contents" class="list-title">Contents</h2>
      ${contents(course, state)}</section>
    ${
      state.started
        ? `<section class="book-foot" aria-label="Your one page and your saved copy">
      ${state.finished ? "" : `<div><h2>Your one page</h2><p>One printed sheet with the sections that you miss most, and your margin notes. Use it on the morning of the exam, even if you have not finished the book.</p>${link(bookPath(course.id, { view: "sheet" }), "See your one page", "text-link")}</div>`}
      <div><h2>Keep a copy</h2><p>This book is saved only in this browser. If you lose this device or clear its data, you lose the book.</p>${link("/settings", "Download a copy in Settings", "text-link")}</div>
    </section>`
        : ""
    }
  </div>`;
}

const saveWarning = (failed) =>
  failed
    ? `<p class="note" role="alert">Your last answer could not be saved in this browser. Reload the page before you continue.</p>`
    : "";

function notes(section) {
  const list = marginNotes(section);
  if (!list.length) return "";
  return `<aside class="book-margin" aria-label="Your margin notes">${list
    .map(
      (answer) =>
        `<p class="book-note">${answer.picked ? `<span>You chose “${esc(plain(answer.picked))}.”</span> ` : ""}${esc(answer.note)}</p>`,
    )
    .join("")}</aside>`;
}

const LETTERS = "ABCDEF";

function choice(question, index, position, result) {
  const right = result && index === question.correctAnswer;
  const wrong = result && !right && index === result.choice;
  return `<label class="choice ${right ? "correct" : wrong ? "incorrect" : ""}">
    <input type="radio" name="book-choice" value="${index}" required ${result ? "disabled" : ""} ${result?.choice === index ? "checked" : ""}>
    <span class="choice-letter" aria-hidden="true">${LETTERS[position]}</span><span>${esc(question.choices[index])}</span>
    ${right ? '<span class="answer-mark">✓ Correct</span>' : wrong ? '<span class="answer-mark">✗ Your answer</span>' : ""}</label>`;
}

// What the answer did to the book.
function outcome(section, result, now) {
  if (!result.correct)
    return `<p>${result.before.folded ? "The full page is open again, and the reason above is in its margin." : "The reason above is now in the margin of this page."}</p>`;
  if (section.cleared)
    return "<p>This section is finished. Its last line leaves your book.</p>";
  if (section.folded && !result.before.folded)
    return `<p>This section folds from ${section.words} words to ${section.foldedWords}.</p><p class="book-folding">${esc(section.takeaway)}</p>`;
  const when = onDay(section.due, now);
  return section.folded
    ? `<p>This section stays folded. Its last check opens ${when}.</p>`
    : `<p>One more correct answer folds this section. The next check opens ${when}.</p>`;
}

function feedback({ section, result, now, actions }) {
  const { question, correct } = result;
  const why = question.choiceExplanations?.[result.choice];
  return `<div class="answer-feedback ${correct ? "" : "wrong"}" id="book-feedback" tabindex="-1" role="status">
    <h3>${correct ? "Correct" : "Incorrect"}</h3>
    ${!correct && why ? `<p><strong>Your choice:</strong> ${esc(why)}</p>` : ""}
    <p><strong>${correct ? "Why:" : "Correct answer:"}</strong> ${esc(question.explanation)}</p>
    ${outcome(section, result, now)}
    ${actions ? `<div class="actions">${actions}</div>` : ""}</div>`;
}

export function questionCard({ section, asked, result, assets, now, actions, label }) {
  const { question, order } = result || asked;
  return `<form class="question-card book-question" data-book-question="${esc(section.key)}">
    <p class="question-meta">${label}</p>
    ${question.stimulus ? `<div class="stimulus"><p>${esc(question.stimulus)}</p></div>` : ""}
    ${question.stimulusBlocks ? renderBlocks(question.stimulusBlocks, assets) : ""}
    <h3 id="book-prompt">${esc(question.prompt)}</h3>
    <fieldset class="choices" aria-labelledby="book-prompt">${order.map((index, position) => choice(question, index, position, result)).join("")}</fieldset>
    ${result ? feedback({ section, result, now, actions }) : '<div class="actions"><button type="submit" class="btn">Check answer</button></div>'}
  </form>`;
}

// What stands under the text of an open section.
function underText({ course, section, card, now }) {
  if (card) return card;
  if (section.due <= now)
    return `<div class="book-status"><p>You answered correctly once. The second check is ready, without the page in front of you.</p>${link(bookPath(course.id, { view: "check", section: section.key }), `Answer it ${arrow}`, "btn secondary")}</div>`;
  return `<div class="book-status"><p>You answered correctly once. The second check opens ${onDay(section.due, now)}. Answer it correctly, and this section folds.</p></div>`;
}

const body = (blocks, assets) =>
  renderBlocks(blocks, assets, (text) => esc(bookText(text)));

function topicSection({ course, section, blocks, assets, card, now }) {
  const id = `id="${esc(section.id)}"`;
  const title = esc(plain(section.title));
  if (section.cleared && !card)
    return `<section class="book-section is-cleared" ${id}><h2>${title}</h2><p>Finished. ${link(`/topic/${section.topicId}?section=${encodeURIComponent(section.id)}`, "Read it in the lesson", "text-link")}</p></section>`;
  if (section.folded && !card)
    return `<section class="book-section is-folded" ${id}><div class="book-text"><h2>${title}</h2><p class="book-takeaway">${esc(section.takeaway)}</p>
      <p class="book-when">${section.due <= now ? `Its next check is ready. ${link(bookPath(course.id, { view: "check", section: section.key }), "Answer it", "text-link")}` : `Its next check opens ${onDay(section.due, now)}.`}</p>
      <details><summary>Open the full section</summary>${body(blocks, assets)}</details></div>${notes(section)}</section>`;
  return `<section class="book-section" ${id}><div class="book-text"><h2>${title}</h2>${body(blocks, assets)}</div>${notes(section)}
    <div class="book-under">${underText({ course, section, card, now })}</div></section>`;
}

export function topicPage({ course, state, topic, lesson, assets, cards, now, failed }) {
  const blocks = new Map(lesson.sections.map((section) => [section.id, section.blocks]));
  const topics = state.units.flatMap((unit) => unit.topics);
  const at = topics.findIndex((item) => item.id === topic.id);
  const near = (item, label) =>
    item
      ? link(
          bookPath(course.id, { topic: item.id }),
          `<span>${label}</span>${esc(item.code)} ${esc(item.title)}`,
        )
      : "<span></span>";
  return `<div class="container book-page">${crumbs(course, topic.code)}
    ${saveWarning(failed)}
    <header class="book-topic-head"><h1>${esc(topic.title)}</h1>
      <p>${tally(topic)} <span aria-hidden="true">·</span> ${pagesLeft(state.pages)} in the book <span aria-hidden="true">·</span> ${link(`/topic/${topic.id}`, "Go to the lesson", "text-link")}</p></header>
    <article class="book-paper">${topic.sections
      .map((section) =>
        topicSection({
          course,
          section,
          blocks: blocks.get(section.id) || [],
          assets,
          card: cards.get(section.key) || "",
          now,
        }),
      )
      .join("")}</article>
    <nav class="book-near" aria-label="Topics in the book">${near(topics[at - 1], "Previous")}${near(topics[at + 1], "Next")}</nav>
  </div>`;
}

export function checkPage({ course, state, queue, index, card, results, now, failed }) {
  const frame = (content) =>
    `<div class="container book-page book-checks">${crumbs(course, "Checks")}${saveWarning(failed)}${content}</div>`;
  if (index < queue.length) {
    const section = queue[index];
    return frame(`<header class="book-topic-head"><h1>Check ${index + 1} of ${queue.length}</h1>
      <p>Topic ${esc(section.topicCode)}, ${esc(section.topicTitle)}</p></header>${card}`);
  }
  const back = link(bookPath(course.id), "Back to your book", "btn secondary");
  if (!results.length)
    return frame(`<header class="book-topic-head"><h1>No check is due</h1>
      <p>${state.nextDue ? `The next one opens ${onDay(state.nextDue, now)}.` : "Read a section and answer its question first."}</p></header><div class="actions">${back}</div>`);
  const count = (test) => results.filter(test).length;
  const folded = count((item) => item.correct && item.before.right === FOLD_AT - 1);
  const opened = results.filter((item) => !item.correct);
  const more = Math.min(state.due.length, CHECKS_AT_ONCE);
  return frame(`<header class="book-topic-head"><h1>${pagesLeft(state.pages)}</h1>
      <p>${many(results.length, "check")} answered.${folded ? ` ${many(folded, "section")} folded.` : ""}${opened.length ? ` ${opened.length === 1 ? "This page is" : "These pages are"} open to read again:` : ""}</p></header>
    ${opened.length ? `<ul class="book-again">${opened.map((item) => `<li>${link(readPath(course.id, item.section), `${esc(item.section.topicCode)} ${esc(plain(item.section.title))}`)}</li>`).join("")}</ul>` : ""}
    <div class="actions">${more ? `<button type="button" class="btn" data-book-action="more">Answer ${more} more</button>` : ""}${back}</div>
    ${!more && state.nextDue ? `<p class="book-when">Nothing else is due today. The next check opens ${onDay(state.nextDue, now)}.</p>` : ""}`);
}

export { crumbs };
