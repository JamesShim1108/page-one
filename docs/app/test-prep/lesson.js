// The parts of a skill lesson: short sections, each with a check that answers back at
// once, and a quiz of practice questions at the end. skill.js puts them on the page.
import { escapeHtml as esc } from "../ui.js";
import { renderBlocks } from "../blocks.js";
import { figureView, itemView } from "./views.js";
import { check as checkItem, respond, retry } from "./controller.js";
import { scopeItems } from "./practice.js";
export const QUIZ_SIZE = 4;

// ---------- Blocks ----------

const lines = (text) =>
  text
    .split("\n")
    .map((line) => esc(line))
    .join("<br>");

function exampleView(block) {
  return `<section class="tp-example" data-tp-example><p class="activity-kind">Worked example</p><h4>${esc(block.title)}</h4>
    <p class="tp-example-prompt">${lines(block.prompt)}</p>
    <ol>${block.steps.map((step, index) => `<li ${index ? "hidden" : ""} tabindex="-1"><strong>${esc(step.move)}</strong><span>${lines(step.why)}</span></li>`).join("")}</ol>
    ${block.steps.length > 1 ? '<button type="button" class="btn secondary" data-tp-next-line>What is the next step? Show it</button>' : ""}</section>`;
}

const pairView = (
  block,
) => `<div class="tp-pair"><div class="tp-pair-wrong"><p class="tp-pair-label">✗ Incorrect</p><p class="tp-pair-text">${lines(block.wrong.text)}</p><p>${esc(block.wrong.why)}</p></div>
    <div class="tp-pair-right"><p class="tp-pair-label">✓ This</p><p class="tp-pair-text">${lines(block.right.text)}</p><p>${esc(block.right.why)}</p></div></div>`;

const VIEWS = {
  example: exampleView,
  pair: pairView,
  reading: (block) =>
    `<blockquote class="tp-lesson-reading"><p>${lines(block.text)}</p></blockquote>`,
  figure: (block) => figureView(block.figure),
};
export const blockView = (block) =>
  VIEWS[block.type] ? VIEWS[block.type](block) : renderBlocks([block]);

// state: { picked: [option positions tried], solved }
export function pickCheck(check, state, option) {
  if (state.solved || state.picked.includes(option)) return state;
  return {
    picked: [...state.picked, option],
    solved: check.options[option].why === null,
  };
}

function checkView(check, index, state) {
  const last = state.picked.at(-1);
  const note = state.solved
    ? `<p class="activity-note is-right"><strong>${state.picked.length > 1 ? "Correct." : "Correct."}</strong> ${esc(check.explanation)}</p>`
    : last === undefined
      ? ""
      : `<p class="activity-note is-wrong"><strong>Incorrect.</strong> ${esc(check.options[last].why)} Try again.</p>`;
  return `<section class="tp-check-card ${state.solved ? "is-solved" : ""}" data-tp-check="${index}" aria-labelledby="tp-check-${index}">
    <p class="activity-kind">Check yourself</p><p class="tp-check-prompt" id="tp-check-${index}">${lines(check.prompt)}</p>
    <div class="tp-step-options" role="group" aria-labelledby="tp-check-${index}">${check.options
      .map((option, at) => {
        const tried = state.picked.includes(at);
        const right = tried && option.why === null;
        return `<button type="button" class="tp-step-option ${right ? "is-right" : tried ? "is-wrong" : ""}" data-tp-option="${at}" ${tried || state.solved ? "disabled" : ""}>${right ? "✓ " : ""}${esc(option.text)}${tried && !right ? '<span class="visually-hidden"> (incorrect)</span>' : ""}</button>`;
      })
      .join("")}</div>
    <div aria-live="polite">${note}</div></section>`;
}

export function partsView(lesson, states) {
  return lesson.parts
    .map(
      (part, index) =>
        `<section class="tp-lesson-part" id="part-${index + 1}" aria-labelledby="part-${index + 1}-title"><h2 id="part-${index + 1}-title" tabindex="-1">${esc(part.title.replace(/\.$/, ""))}</h2>
        ${part.blocks.map(blockView).join("\n")}
        ${checkView(part.check, index, states[index])}</section>`,
    )
    .join("");
}

// Opens the next step of a worked example. Returns false when something else was clicked.
export function showNextStep(event) {
  const more = event.target.closest?.("[data-tp-next-line]");
  if (!more) return false;
  const box = more.closest("[data-tp-example]");
  const next = box.querySelector("li[hidden]");
  next.hidden = false;
  next.focus({ preventScroll: true });
  if (!box.querySelector("li[hidden]")) more.remove();
  return true;
}

export function mountParts(root, lesson, states, onSolved) {
  const onClick = (event) => {
    if (showNextStep(event)) return;
    const button = event.target.closest?.("[data-tp-option]");
    const card = button?.closest("[data-tp-check]");
    if (!card) return;
    const index = Number(card.dataset.tpCheck);
    const { check } = lesson.parts[index];
    states[index] = pickCheck(check, states[index], Number(button.dataset.tpOption));
    card.outerHTML = checkView(check, index, states[index]);
    root
      .querySelector(`[data-tp-check="${index}"] .tp-step-option:not([disabled])`)
      ?.focus({ preventScroll: true });
    if (states[index].solved) onSolved(index);
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

// ---------- The quiz at the end ----------

const RANK = { easy: 0, medium: 1, hard: 2 };

// Questions not answered before come first. Easy ones open the quiz.
export function pickQuiz(items, test, skillId, progress, random = Math.random) {
  const pool = scopeItems(items, test, { skill: skillId })
    .map((item) => ({
      item,
      order: (progress.items[item.id] ? 10 : 0) + random(),
    }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
  const chosen = [];
  for (const level of ["easy", "medium", "medium", "hard"]) {
    const next = pool.find((item) => item.difficulty === level && !chosen.includes(item));
    if (next) chosen.push(next);
  }
  for (const item of pool)
    if (chosen.length < QUIZ_SIZE && !chosen.includes(item)) chosen.push(item);
  return chosen
    .slice(0, QUIZ_SIZE)
    .sort((a, b) => RANK[a.difficulty] - RANK[b.difficulty]);
}

/**
 * One question at a time, checked as soon as a choice is tapped.
 * record(item, correct, response) saves an answer, and done(right, total) runs after the last one.
 */
export function createLessonQuiz({ items, record, done, after }) {
  let index = 0;
  let states = items.map(() => retry());
  let finished = false;
  const right = () => states.filter((state) => state.result?.correct).length;

  function html() {
    if (!items.length) return "";
    const dots = `<div class="tp-dots" role="img" aria-label="Question ${Math.min(index + 1, items.length)} of ${items.length}">${states.map((state, at) => `<i class="${state.checked ? (state.result.correct ? "is-right" : "is-missed") : ""} ${at === index && !finished ? "is-current" : ""}"></i>`).join("")}</div>`;
    const body = finished
      ? `<div class="tp-quiz-done" tabindex="-1"><p class="tp-quiz-score"><strong>${right()} of ${items.length}</strong> correct</p>${after(right(), items.length)}</div>`
      : itemView(items[index], states[index], {
          heading: "h3",
          number: index + 1,
          total: items.length,
          instant: true,
          footer: states[index].checked
            ? `<button type="button" class="btn" data-tp-quiz="next">${index === items.length - 1 ? "Finish the lesson" : "Next question"}</button>`
            : "",
        });
    return `<section class="tp-lesson-quiz" id="quiz" aria-labelledby="quiz-title"><p class="eyebrow">Lesson quiz</p><h2 id="quiz-title" tabindex="-1">${items.length} practice questions</h2><p class="muted">Select an answer to see immediately whether it is correct and why.</p>${dots}${body}</section>`;
  }

  function enhance(root) {
    const redraw = (focus) => {
      const box = root.querySelector(".tp-lesson-quiz");
      if (!box) return;
      box.outerHTML = html();
      const target = root.querySelector(`.tp-lesson-quiz ${focus}`);
      target?.focus({ preventScroll: true });
      const top = target?.getBoundingClientRect().top ?? 0;
      const middle = focus === ".answer-feedback" ? innerHeight * 0.45 : 110;
      if (top < 90 || top > innerHeight * 0.55) scrollTo({ top: scrollY + top - middle });
    };
    const inQuiz = (event) => event.target.closest?.(".tp-lesson-quiz");
    const grade = () => {
      const next = checkItem(items[index], states[index]);
      states[index] = next;
      if (next.checked) record(items[index], next.result.correct, next.response);
      redraw(next.checked ? ".answer-feedback" : "[data-tp-entry]");
    };
    let tapped = false;
    const onPointer = () => (tapped = true);
    const onKey = () => (tapped = false);
    const onChange = (event) => {
      if (!inQuiz(event) || !event.target.matches("[data-tp-choice]")) return;
      const { value } = event.target;
      states[index] = respond(value);
      // Arrow keys only move the choice, so a keyboard user presses Check answer.
      if (tapped) grade();
      else redraw(`[data-tp-choice][value="${CSS.escape(value)}"]`);
    };
    const onInput = (event) => {
      if (!inQuiz(event) || !event.target.matches("[data-tp-entry]")) return;
      states[index] = respond(event.target.value);
      const button = event.target.closest("form").querySelector('button[type="submit"]');
      if (button) button.disabled = event.target.value.trim() === "";
    };
    const onSubmit = (event) => {
      if (!inQuiz(event)) return;
      event.preventDefault();
      if (!states[index].checked) grade();
    };
    const onClick = (event) => {
      const action = event.target.closest?.("[data-tp-quiz]")?.dataset.tpQuiz;
      if (action === "next") {
        if (index < items.length - 1) {
          index += 1;
          redraw(".question-card .tp-stem, .question-card");
          root.querySelector(".tp-lesson-quiz h2")?.focus({ preventScroll: true });
        } else {
          finished = true;
          done(right(), items.length);
          redraw(".tp-quiz-done");
        }
      } else if (action === "again") {
        index = 0;
        states = items.map(() => retry());
        finished = false;
        redraw("h2");
      }
    };
    root.addEventListener("pointerdown", onPointer);
    root.addEventListener("keydown", onKey);
    root.addEventListener("change", onChange);
    root.addEventListener("input", onInput);
    root.addEventListener("submit", onSubmit);
    root.addEventListener("click", onClick);
    return () => {
      root.removeEventListener("pointerdown", onPointer);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("change", onChange);
      root.removeEventListener("input", onInput);
      root.removeEventListener("submit", onSubmit);
      root.removeEventListener("click", onClick);
    };
  }
  return { html, enhance };
}
