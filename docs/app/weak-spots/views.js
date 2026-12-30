import { escapeHtml as esc, arrow, breadcrumbs, link } from "../ui.js";
import { RIGHT_TO_LEAVE, WEAK_TEST_SIZE } from "./rank.js";

const many = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const OVERVIEW_LIMIT = 10;

export function weakSpotsPath(scopeId, topicId = "", extra = {}) {
  const params = new URLSearchParams({ course: scopeId });
  if (topicId) params.set("topic", topicId);
  for (const [key, value] of Object.entries(extra)) if (value) params.set(key, value);
  return `/weak-spots?${params}`;
}

function chooser(scope, courses, tests) {
  const option = (item) =>
    `<option value="${esc(item.id)}" ${item.id === scope.id ? "selected" : ""}>${esc(item.title)}</option>`;
  return `<label class="session-field weak-chooser"><span>Course or test</span><select data-weak-course>
    <optgroup label="Courses">${courses.map(option).join("")}</optgroup>
    <optgroup label="PSAT and SAT">${tests.map(option).join("")}</optgroup></select></label>`;
}

function tab(scope, topic, current, count) {
  const active = topic.id === current;
  return `<li><a href="#${esc(weakSpotsPath(scope.id, topic.id))}" class="weak-tab" ${active ? 'aria-current="page"' : ""}>
    <span>${topic.code ? `<span class="weak-code">${esc(topic.code)}</span> ` : ""}${esc(topic.title)}</span>${count ? `<b class="weak-count">${count}<span class="visually-hidden"> to redo</span></b>` : ""}</a></li>`;
}

// Every topic has its own tab, grouped by unit. The open group holds the current tab.
function menu({ scope, groups, topic, counts }) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const current = topic?.id || "";
  return `<details class="weak-menu" open><summary>Choose a topic</summary><nav aria-label="Topics in ${esc(scope.title)}">
    <ul>${tab(scope, { id: "", title: "All topics" }, current, total)}</ul>
    ${groups
      .map((group) => {
        const count = group.topics.reduce((sum, item) => sum + (counts[item.id] || 0), 0);
        const open =
          groups.length < 3 ||
          group.topics.some((item) => item.id === current) ||
          (!current && count);
        return `<details class="weak-group" ${open ? "open" : ""}><summary><span>${esc(group.title)}</span>${count ? `<b class="weak-count">${count}<span class="visually-hidden"> to redo</span></b>` : ""}</summary>
      <ul>${group.topics.map((item) => tab(scope, item, current, counts[item.id])).join("")}</ul></details>`;
      })
      .join("")}
  </nav></details>`;
}

function workRow(row, showTopic) {
  const share = Math.round((row.misses / row.answers) * 100);
  return `<li class="weak-row"><div><h4>${esc(row.title.replace(/\.$/, ""))}</h4>
    ${showTopic ? `<p class="weak-from">${esc(row.topicLabel)}</p>` : ""}
    <p class="weak-tally"><span class="weak-bar" aria-hidden="true"><i style="width:${share}%"></i></span>Missed ${row.misses} of ${many(row.answers, "answer")}</p></div>
    ${link(row.path, row.linkLabel, "text-link")}</li>`;
}

function testCard({ weakCount, testCount, startActions, active }) {
  return `<section class="weak-test" aria-labelledby="weak-test-title"><h3 id="weak-test-title">Practice test</h3>
    <p>${many(testCount, "question")} that you previously missed.${weakCount > testCount ? ` These are the questions you miss most often, out of ${weakCount}.` : ""} A question is removed from this test after you answer it correctly ${RIGHT_TO_LEAVE === 2 ? "twice" : `${RIGHT_TO_LEAVE} times`} in a row.</p>
    <div class="actions">${startActions}</div>
    ${active ? `<p>Your previous test is unfinished. ${link(active, "Continue test", "text-link")}</p>` : ""}
  </section>`;
}

const titles = (rows) => rows.map((row) => esc(row.title.replace(/\.$/, ""))).join("; ");

function panel(state) {
  const { topic, sections, testCount, answered, emptyAction } = state;
  const heading = topic
    ? `${topic.code ? `${esc(topic.code)} ` : ""}${esc(topic.title)}`
    : "All topics";
  if (!testCount) {
    const [title, text] = answered
      ? [
          "No areas to improve",
          "You have no remaining missed questions. Any new ones will appear here.",
        ]
      : [
          "No answers yet",
          "Take a quiz first. Sections with missed questions will be listed here, along with a practice test built from those questions.",
        ];
    return `<section class="weak-panel" aria-labelledby="weak-title"><h2 id="weak-title">${heading}</h2>
      <div class="empty-state"><h2>${title}</h2><p>${text}</p>${emptyAction}</div></section>`;
  }
  const shown = topic ? sections.work : sections.work.slice(0, OVERVIEW_LIMIT);
  const [first] = shown;
  return `<section class="weak-panel" aria-labelledby="weak-title"><h2 id="weak-title">${heading}</h2>
    ${first ? `<p class="weak-lead">Start with <strong>${esc(first.title.replace(/\.$/, ""))}</strong>. It needs the most work.</p>` : ""}
    ${testCard(state)}
    ${
      shown.length
        ? `<h3>Sections to review</h3><ol class="weak-list">${shown.map((row) => workRow(row, !topic)).join("")}</ol>
      ${sections.work.length > shown.length ? `<p class="muted">These are the ${shown.length} that most need review, out of ${sections.work.length}. Open a topic to see the rest.</p>` : ""}`
        : ""
    }
    ${topic && sections.well.length ? `<p class="weak-rest"><strong>Strong areas:</strong> ${titles(sections.well)}</p>` : ""}
    ${topic && sections.untried.length ? `<p class="weak-rest"><strong>No answers yet:</strong> ${titles(sections.untried)}</p>` : ""}
  </section>`;
}

export function weakSpotsPage(state) {
  const { scope, courses, tests, topic, notice = "" } = state;
  return `<div class="container weak-page">${breadcrumbs([
    ["Home", "/"],
    ["Areas to improve", weakSpotsPath(scope.id)],
    ...(topic ? [[scope.shortTitle], [topic.code || topic.title]] : [[scope.shortTitle]]),
  ])}
    <header class="page-intro"><h1>Areas to improve</h1><p>The sections that most need review, based on questions missed in this browser. Practice tests here have up to ${WEAK_TEST_SIZE} questions.</p></header>
    ${notice ? `<p class="session-notice" role="status">${esc(notice)}</p>` : ""}
    ${chooser(scope, courses, tests)}
    <div class="weak-layout">${menu(state)}${panel(state)}</div>
  </div>`;
}

export const startButtons = `<button type="button" class="btn" data-weak-start="test">Start practice test ${arrow}</button>
  <button type="button" class="btn secondary" data-weak-start="practice">Show answers after each question</button>`;
