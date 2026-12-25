// A skill guide page: how to spot the question, three moves, one trap, a worked
// example the student steps through, a hands-on lab for some skills, and practice.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import { labView, mountLab } from "./labs.js";
import { levelMeter } from "./views.js";
import { createProgressStore, skillLevel } from "./progress.js";
import { testSkills } from "./smart-set.js";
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
        return `<button type="button" class="tp-step-option ${wrong ? "is-wrong" : ""}" data-tp-step="${index}" ${wrong ? "disabled" : ""}>${esc(option)}${wrong ? '<span class="visually-hidden"> (not this one)</span>' : ""}</button>`;
      })
      .join("")}</div>
    <p class="tp-step-hint" aria-live="polite">${state.wrong.length ? "Not that one. Try another." : ""}</p></div></li>`;
}

export function createSkillPage({ test, guides, params, repaint }) {
  const skills = testSkills(test);
  const position = skills.findIndex((skill) => skill.id === params.get("skill"));
  const skill = skills[position];
  const guide = guides.find((entry) => entry.skillId === skill?.id);
  const progress = createProgressStore().value;
  let state = { index: 0, wrong: [] };
  let pendingFocus = "";

  function practice() {
    const base = `/test-practice/${test.id}?skill=${skill.id}`;
    const endless = templatesFor(skill.id, test.id).length
      ? link(`${base}&mode=endless`, "Endless, new numbers", "btn secondary")
      : "";
    return `<div class="actions tp-skill-actions">${skill.itemCount ? link(base, `Practice ${skill.itemCount} ${skill.itemCount === 1 ? "question" : "questions"} ${arrow}`, "btn") : ""}${endless}${skill.id === "rw-words-in-context" ? link(`/test-words/${test.id}`, "Word gym", "btn secondary") : ""}</div>`;
  }

  function page() {
    if (!skill || !guide)
      return `<div class="container tp-page"><section class="empty-state"><h1>That skill is not on the ${esc(test.title)}.</h1>${link(`/test-prep/${test.id}`, "See every skill", "btn")}</section></div>`;
    const { steps, prompt } = guide.example;
    const done = state.index >= steps.length;
    const next = skills[position + 1];
    return `<div class="container tp-page tp-guide">
      ${breadcrumbs([
        ["Home", "/"],
        ["PSAT / SAT", "/test-prep"],
        [test.title, `/test-prep/${test.id}`],
        [skill.title],
      ])}
      <div class="page-intro"><p class="eyebrow">${esc(skill.domainTitle)}</p><h1>${esc(skill.title)}</h1>
        <p>${levelMeter(skillLevel(progress, skill.id))}</p>${practice()}</div>
      <div class="tp-guide-grid">
        <section class="tp-guide-card tp-guide-spot"><h2>Spot it</h2><p>${esc(guide.spot)}</p></section>
        <section class="tp-guide-card"><h2>Three moves</h2><ol>${guide.moves.map((move) => `<li>${esc(move)}</li>`).join("")}</ol></section>
        <section class="tp-guide-card tp-guide-trap"><h2>The trap</h2><p>${esc(guide.trap)}</p></section>
      </div>
      <section class="tp-walk" aria-labelledby="tp-walk-title"><p class="eyebrow">Walk through one</p><h2 id="tp-walk-title">You choose each move</h2>
        <div class="tp-walk-prompt">${paragraphs(prompt)}</div>
        <ol class="tp-steps">${steps.map((step, index) => stepView(step, index, state)).join("")}</ol>
        ${done ? `<div class="tp-walk-done" tabindex="-1"><p><strong>That is the whole method.</strong> Now try one with no help.</p>${practice()}<button type="button" class="text-button" data-tp-step-reset>Walk through it again</button></div>` : ""}
      </section>
      ${guide.lab ? labView(guide.lab) : ""}
      <nav class="tp-guide-nav" aria-label="Skills">${link(`/test-prep/${test.id}`, "All skills", "text-link")}${next ? link(`/test-skill/${test.id}?skill=${next.id}`, `Next: ${esc(next.title)} ${arrow}`, "text-link") : ""}</nav>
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
    // Only the walk-through is redrawn, so a lab in progress keeps its state.
    const redraw = (focus) => {
      const next = document.createElement("div");
      next.innerHTML = page();
      root.querySelector(".tp-walk").replaceWith(next.querySelector(".tp-walk"));
      root.querySelector(focus)?.focus({ preventScroll: true });
    };
    const onClick = (event) => {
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
      root.removeEventListener("click", onClick);
    };
  }

  return { title: skill?.title || test.title, page, enhance, repaint };
}
