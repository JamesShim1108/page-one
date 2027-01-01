// A lesson on taking the test: the same parts and checks as a skill lesson, with links to
// practice at the end in place of a quiz.
import { escapeHtml as esc, link, breadcrumbs } from "../ui.js";
import { mountParts, partsView } from "./lesson.js";

export const strategyPath = (test, lesson) =>
  `/test-learn/${test.id}?lesson=${lesson.id}`;

export function strategyStatus(value, lesson) {
  const passed = value.lessons[lesson.id]?.checks.length || 0;
  return passed >= lesson.checks ? "done" : passed ? "started" : "new";
}

// Where to use each idea next.
const PRACTICE = {
  "strategy-calculator": ["section=math&mode=random", "Apply this to math problems"],
  "strategy-choices": ["section=math&mode=random", "Apply this to math problems"],
  "strategy-pacing": ["section=math&mode=module", "Try a timed module"],
  "strategy-wrong-answers": ["section=rw&mode=random", "Apply this to reading questions"],
};

export function createStrategyPage({ test, testPrep, lesson, store }) {
  const all = testPrep.strategy || [];
  const position = all.findIndex((entry) => entry.id === lesson?.id);
  const next = all[position + 1];
  const states = lesson ? lesson.parts.map(() => ({ picked: [], solved: false })) : [];

  function page() {
    if (!lesson)
      return `<div class="container tp-page"><section class="empty-state"><h1>This lesson could not be found</h1>${link(`/test-learn/${test.id}`, "View all lessons", "btn")}</section></div>`;
    const [query, label] = PRACTICE[lesson.id] || ["mode=smart", "Start a mixed set"];
    return `<div class="container tp-page tp-guide">
      ${breadcrumbs([
        ["Home", "/"],
        ["PSAT / SAT", "/test-prep"],
        [test.title, `/test-prep/${test.id}`],
        ["Lessons", `/test-learn/${test.id}`],
        [lesson.title],
      ])}
      <div class="page-intro"><h1>${esc(lesson.title)}</h1>
        <p class="tp-lesson-lead">${esc(lesson.lead)}</p>
        <p class="tp-lesson-facts"><span>${lesson.minutes} minutes</span></p></div>
      ${partsView(lesson, states)}
      <section class="tp-quiz-done"><h2>Key points</h2><ul class="tp-recap">${lesson.recap.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
        <div class="actions">${link(`/test-practice/${test.id}?${query}`, label, "btn")}${next ? link(strategyPath(test, next), `Next: ${esc(next.title)}`, "btn secondary") : ""}</div></section>
      <nav class="tp-guide-nav" aria-label="Lessons">${link(`/test-learn/${test.id}`, "All lessons", "text-link")}</nav>
    </div>`;
  }

  return {
    title: lesson?.title || test.title,
    page,
    enhance: () => {
      const root = document.getElementById("main");
      return root && lesson
        ? mountParts(root, lesson, states, (index) => store.passCheck(lesson.id, index))
        : () => {};
    },
  };
}
