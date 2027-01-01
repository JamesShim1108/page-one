// A skill's lesson page: short sections that each end with a check, a guide (how to spot
// the question, three moves, one trap), a worked example the student steps through, a
// hands-on lab for some skills, and a quiz of practice questions.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import { labView, mountLab } from "./labs.js";
import { levelMeter } from "./views.js";
import { createProgressStore, skillLevel } from "./progress.js";
import { testSkills } from "./smart-set.js";
import { createLessonQuiz, mountParts, partsView, pickQuiz } from "./lesson.js";
import { createLessonStore, lessonStatus } from "./lesson-progress.js";
import { templatesFor } from "./generators.js";

const paragraphs = (text) =>
  text
    .split("\n")
    .map((line) => `<p>${esc(line)}</p>`)
    .join("");

// state: { index, wrong: [option positions tried on this step] }
export function pickStep(steps, state, option) {
  const step = steps[state.index];
  if (!step) return state;
  if (option === step.correct) return { index: state.index + 1, wrong: [] };
  return state.wrong.includes(option)
    ? state
    : { ...state, wrong: [...state.wrong, option] };
}

function stepView(step, position, state) {
  const number = `<span class="tp-step-number" aria-hidden="true">${position + 1}</span>`;
  if (position < state.index)
    return `<li class="tp-step is-done">${number}<div><p class="tp-step-ask">${esc(step.ask)}</p><p class="tp-step-answer">✓ ${esc(step.options[step.correct])}</p><p>${esc(step.why)}</p></div></li>`;
  if (position > state.index) return "";
  return `<li class="tp-step is-current">${number}<div><p class="tp-step-ask" id="tp-step-ask" tabindex="-1">${esc(step.ask)}</p>
    <div class="tp-step-options" role="group" aria-labelledby="tp-step-ask">${step.options
      .map((option, index) => {
        const wrong = state.wrong.includes(index);
        return `<button type="button" class="tp-step-option ${wrong ? "is-wrong" : ""}" data-tp-step="${index}" ${wrong ? "disabled" : ""}>${esc(option)}${wrong ? '<span class="visually-hidden"> (incorrect)</span>' : ""}</button>`;
      })
      .join("")}</div>
    <p class="tp-step-hint" aria-live="polite">${state.wrong.length ? "Incorrect. Select another answer." : ""}</p></div></li>`;
}

export function createSkillPage({
  test,
  guides,
  lesson = null,
  items = [],
  params,
  repaint,
}) {
  const skills = testSkills(test);
  const position = skills.findIndex((skill) => skill.id === params.get("skill"));
  const skill = skills[position];
  const guide = guides.find((entry) => entry.skillId === skill?.id);
  const store = createProgressStore();
  const progress = store.value;
  const finished = createLessonStore();
  const checks = (lesson?.parts || []).map(() => ({ picked: [], solved: false }));
  const quiz = createLessonQuiz({
    items: skill && lesson ? pickQuiz(items, test, skill.id, progress) : [],
    record: (item, correct, response) => store.record(item, { correct, response }),
    done: (right, total) => finished.finishQuiz(skill.id, right, total),
    after: quizAfter,
  });
  let state = { index: 0, wrong: [] };
  let pendingFocus = "";

  function quizAfter(right, total) {
    const next = skills[position + 1];
    const words =
      right === total
        ? "All correct. This skill will reappear in later mixed sets to reinforce it."
        : right >= total / 2
          ? "Good progress. Additional practice will reinforce this skill."
          : "This skill needs further practice. Review the three steps, and then try again.";
    return `<p>${words}</p>
      ${lesson ? `<ul class="tp-recap">${lesson.recap.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>` : ""}
      <div class="actions">${next ? link(`/test-skill/${test.id}?skill=${next.id}`, `Next lesson: ${esc(next.title)} ${arrow}`, "btn") : link(`/test-learn/${test.id}`, `All lessons ${arrow}`, "btn")}${link(`/test-practice/${test.id}?mode=random&skill=${skill.id}`, "More questions, one at a time", "btn secondary")}<button type="button" class="text-button" data-tp-quiz="again">Retry these questions</button></div>`;
  }

  // Links to each part, with a check mark on the ones already finished.
  function contents() {
    if (!lesson) return "";
    const entry = finished.value.lessons[skill.id];
    const row = (href, title, done) =>
      `<li class="${done ? "is-done" : ""}"><button type="button" data-tp-jump="${href}">${esc(title)}${done ? '<span class="visually-hidden"> (finished)</span>' : ""}</button></li>`;
    return `<nav class="tp-contents" aria-label="In this lesson"><ol>${lesson.parts.map((part, index) => row(`part-${index + 1}`, part.title.replace(/\.$/, ""), entry?.checks.includes(index))).join("")}${row("guide", "The method in three steps", false)}${quiz.html() ? row("quiz", "Lesson quiz", Boolean(entry?.of)) : ""}</ol></nav>`;
  }

  function practice() {
    const base = `/test-practice/${test.id}?skill=${skill.id}`;
    const endless = templatesFor(skill.id, test.id).length
      ? link(
          `${base}&mode=endless`,
          "Unlimited practice with new values",
          "btn secondary",
        )
      : "";
    return `<div class="actions tp-skill-actions">${skill.itemCount ? link(base, `Practice ${skill.itemCount} ${skill.itemCount === 1 ? "question" : "questions"} ${arrow}`, "btn") : ""}${endless}${skill.id === "rw-words-in-context" ? link(`/test-words/${test.id}`, "Vocabulary practice", "btn secondary") : ""}</div>`;
  }

  function page() {
    if (!skill || !guide)
      return `<div class="container tp-page"><section class="empty-state"><h1>That skill is not on the ${esc(test.title)}.</h1>${link(`/test-prep/${test.id}`, "View all skills", "btn")}</section></div>`;
    const { steps, prompt } = guide.example;
    const done = state.index >= steps.length;
    const next = skills[position + 1];
    return `<div class="container tp-page tp-guide">
      ${breadcrumbs([
        ["Home", "/"],
        ["PSAT / SAT", "/test-prep"],
        [test.title, `/test-prep/${test.id}`],
        ["Learn", `/test-learn/${test.id}`],
        [skill.title],
      ])}
      <div class="page-intro"><p class="eyebrow">${esc(skill.domainTitle)} · Lesson ${position + 1} of ${skills.length}</p><h1>${esc(skill.title)}</h1>
        ${lesson ? `<p class="tp-lesson-lead">${esc(lesson.lead)}</p>` : ""}
        <p class="tp-lesson-facts">${levelMeter(skillLevel(progress, skill.id))}${lesson ? `<span>${lesson.minutes} minutes</span>` : ""}${lessonStatus(finished.value, skill).state === "done" ? "<span>✓ Lesson finished</span>" : ""}${lesson && test.book ? link(`/book/${test.id}?topic=${skill.domainId}&section=${skill.id}`, "This lesson in your book", "text-link") : ""}</p>${lesson ? contents() : practice()}</div>
      ${lesson ? partsView(lesson, checks) : ""}
      <div class="tp-guide-grid" id="guide" tabindex="-1">
        <section class="tp-guide-card tp-guide-spot"><h2>Recognizing the question</h2><p>${esc(guide.spot)}</p></section>
        <section class="tp-guide-card"><h2>Three steps</h2><ol>${guide.moves.map((move) => `<li>${esc(move)}</li>`).join("")}</ol></section>
        <section class="tp-guide-card tp-guide-trap"><h2>Common error</h2><p>${esc(guide.trap)}</p></section>
      </div>
      <section class="tp-walk" aria-labelledby="tp-walk-title"><p class="eyebrow">Guided example</p><h2 id="tp-walk-title">Select each step</h2>
        <div class="tp-walk-prompt">${paragraphs(prompt)}</div>
        <ol class="tp-steps">${steps.map((step, index) => stepView(step, index, state)).join("")}</ol>
        ${done ? `<div class="tp-walk-done" tabindex="-1"><p><strong>You have completed the method.</strong> Next, solve a question independently.</p>${lesson ? "" : practice()}<button type="button" class="text-button" data-tp-step-reset>Repeat the guided example</button></div>` : ""}
      </section>
      ${guide.lab ? labView(guide.lab) : ""}
      ${quiz.html()}
      ${lesson ? `<section class="tp-more-practice" aria-labelledby="tp-more-title"><h2 id="tp-more-title">More practice</h2>${practice()}</section>` : ""}
      <nav class="tp-guide-nav" aria-label="Skills">${link(`/test-learn/${test.id}`, "All lessons", "text-link")}${next ? link(`/test-skill/${test.id}?skill=${next.id}`, `Next: ${esc(next.title)} ${arrow}`, "text-link") : ""}</nav>
    </div>`;
  }

  function enhance() {
    const root = document.getElementById("main");
    if (!root || !guide) return () => {};
    if (pendingFocus) {
      root.querySelector(pendingFocus)?.focus({ preventScroll: false });
      pendingFocus = "";
    }
    const stopLab = mountLab(root);
    const stopParts = lesson
      ? mountParts(root, lesson, checks, (index) => {
          finished.passCheck(skill.id, index);
          root.querySelectorAll(".tp-contents li")[index]?.classList.add("is-done");
        })
      : () => {};
    const stopQuiz = quiz.enhance(root);
    // Only the walk-through is redrawn, so a lab in progress keeps its state.
    const redraw = (focus) => {
      const next = document.createElement("div");
      next.innerHTML = page();
      root.querySelector(".tp-walk").replaceWith(next.querySelector(".tp-walk"));
      root.querySelector(focus)?.focus({ preventScroll: true });
    };
    const onClick = (event) => {
      const jump = event.target.closest?.("[data-tp-jump]")?.dataset.tpJump;
      if (jump) {
        const target = root.querySelector(`#${jump}`);
        (target?.querySelector("h2") || target)?.focus({ preventScroll: true });
        const header = document.querySelector(".site-header")?.offsetHeight || 0;
        if (target)
          window.scrollTo({
            top: window.scrollY + target.getBoundingClientRect().top - header - 20,
          });
        return;
      }
      if (event.target.closest?.("[data-tp-step-reset]")) {
        state = { index: 0, wrong: [] };
        redraw("#tp-step-ask");
        return;
      }
      const button = event.target.closest?.("[data-tp-step]");
      if (!button) return;
      const before = state.index;
      state = pickStep(guide.example.steps, state, Number(button.dataset.tpStep));
      const finished = state.index >= guide.example.steps.length;
      redraw(
        finished
          ? ".tp-walk-done"
          : state.index > before
            ? "#tp-step-ask"
            : ".tp-step-option:not([disabled])",
      );
    };
    root.addEventListener("click", onClick);
    return () => {
      stopLab();
      stopParts();
      stopQuiz();
      root.removeEventListener("click", onClick);
    };
  }

  return { title: skill?.title || test.title, page, enhance, repaint };
}
