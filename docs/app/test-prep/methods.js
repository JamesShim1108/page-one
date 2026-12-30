// "Identify the question type": ten math questions to name and not to solve. On the test nobody says
// which method a question needs, so this practices only that first decision.
import { escapeHtml as esc, link, arrow, breadcrumbs } from "../ui.js";
import { createRandom } from "./random.js";
import { testSkills } from "./smart-set.js";

export const METHOD_ROUND = 10;

// Kinds that can both describe one question are never offered against each other.
const OVERLAPS = [
  ["math-linear-equations-one", "math-linear-equations-two", "math-linear-functions"],
  ["math-linear-equations-two", "math-linear-systems", "math-linear-functions"],
  ["math-linear-equations-one", "math-linear-inequalities"],
  ["math-equivalent-expressions", "math-nonlinear-equations", "math-nonlinear-functions"],
  ["math-ratios-rates", "math-percentages", "math-linear-functions"],
  ["math-linear-functions", "math-two-variable-data"],
  ["math-percentages", "math-nonlinear-functions"],
  ["math-ratios-rates", "math-probability", "math-inference", "math-percentages"],
  ["math-inference", "math-statistical-claims"],
  ["math-lines-angles-triangles", "math-right-triangles-trig", "math-area-volume"],
  ["math-circles", "math-area-volume"],
  ["math-ratios-rates", "math-area-volume", "math-right-triangles-trig"],
  [
    "math-lines-angles-triangles",
    "math-linear-equations-one",
    "math-linear-inequalities",
  ],
  ["math-area-volume", "math-percentages"],
  ["math-area-volume", "math-nonlinear-functions"],
  ["math-circles", "math-nonlinear-equations", "math-equivalent-expressions"],
];
export const overlap = (left, right) =>
  left === right ||
  OVERLAPS.some((group) => group.includes(left) && group.includes(right));

const readable = (item) => !item.table && !item.figure && item.stem.length <= 420;

// One question per kind until the kinds run out, so neighbors need different methods.
export function buildMethodRound(items, skills, random, size = METHOD_ROUND) {
  const math = skills.filter((skill) => skill.sectionId === "math");
  const bySkill = new Map(
    math.map((skill) => [
      skill.id,
      random.shuffle(items.filter((item) => item.skillId === skill.id && readable(item))),
    ]),
  );
  const round = [];
  while (round.length < size) {
    const before = round.length;
    for (const skill of random.shuffle(math)) {
      const item = bySkill.get(skill.id).pop();
      if (!item || round.length >= size) continue;
      const others = [];
      for (const other of random.shuffle(math))
        if (
          others.length < 3 &&
          ![skill, ...others].some((chosen) => overlap(chosen.id, other.id))
        )
          others.push(other);
      if (others.length < 3) continue;
      round.push({ item, skill, choices: random.shuffle([skill, ...others]) });
    }
    if (round.length === before) break;
  }
  return round;
}

// Titles are written as headings, so they are quoted inside a sentence.
const kindName = (skill) => `“${skill.title}”`;

const stem = (text) =>
  text
    .split("\n")
    .filter(Boolean)
    .map((line) => `<p>${esc(line)}</p>`)
    .join("");

export function createMethodDrill({
  test,
  items,
  guides,
  repaint,
  seed = String(Date.now()),
}) {
  const random = createRandom(seed);
  const skills = testSkills(test);
  const available = items.filter((item) => item.tests.includes(test.id));
  const guideFor = (id) => guides.find((guide) => guide.skillId === id);
  let state;
  const start = () => {
    state = {
      round: buildMethodRound(available, skills, random),
      index: 0,
      picked: null,
      results: [],
    };
  };
  start();

  function questionView() {
    const { item, skill, choices } = state.round[state.index];
    const answered = state.picked !== null;
    const guide = guideFor(skill.id);
    const right = answered && choices[state.picked].id === skill.id;
    return `<section class="tp-word-card" aria-labelledby="tp-kind-ask">
      <p class="tp-word-count">${state.index + 1} of ${state.round.length}</p>
      <div class="tp-kind-stem" id="tp-kind-stem" tabindex="-1">${stem(item.stem)}</div>
      <p class="tp-word-prompt" id="tp-kind-ask">What type of question is this? Identify it without solving.</p>
      <ul class="tp-word-choices tp-kind-choices">${choices
        .map((choice, index) => {
          const mark = !answered
            ? ""
            : choice.id === skill.id
              ? "is-right"
              : index === state.picked
                ? "is-wrong"
                : "is-other";
          const note =
            mark === "is-right"
              ? " (the answer)"
              : mark === "is-wrong"
                ? " (your choice)"
                : "";
          const label = `<b>${esc(choice.title)}<span class="visually-hidden">${note}</span></b>`;
          return `<li>${answered ? `<div class="tp-word-choice ${mark}">${label}</div>` : `<button type="button" class="tp-word-choice" data-tp-kind="${index}">${label}</button>`}</li>`;
        })
        .join("")}</ul>
      ${
        answered
          ? `<div class="tp-word-result" role="status"><p><strong>${right ? "Correct." : "Incorrect."}</strong> It is ${esc(kindName(skill))}.</p>
          ${guide ? `<p><strong>How to recognize this type:</strong> ${esc(guide.spot)}</p><p><strong>First move:</strong> ${esc(guide.moves[0])}</p>` : ""}
          <button type="button" class="btn" data-tp-kind-next>${state.index + 1 < state.round.length ? `Next ${arrow}` : `Review this round ${arrow}`}</button></div>`
          : ""
      }</section>`;
  }

  function summaryView() {
    const right = state.results.filter((result) => result.correct).length;
    const missed = [
      ...new Map(
        state.results
          .filter((result) => !result.correct)
          .map((result) => [result.skill.id, result.skill]),
      ).values(),
    ];
    return `<section class="tp-word-card"><h2 id="tp-kind-done" tabindex="-1">${right} of ${state.results.length}</h2>
      <p>${missed.length ? "These are the types you did not identify. Each guide begins with how to recognize them." : "You identified every type correctly. Next, solve a mixed set, in which you must select the method yourself."}</p>
      ${missed.length ? `<ul class="tp-kind-missed">${missed.map((skill) => `<li>${link(`/test-skill/${test.id}?skill=${skill.id}`, `${esc(skill.title)} ${arrow}`, "text-link")}</li>`).join("")}</ul>` : ""}
      <div class="actions"><button type="button" class="btn" data-tp-kind-again>Ten more questions ${arrow}</button>${link(`/test-practice/${test.id}?mode=smart&section=math`, "Solve a mixed set", "btn secondary")}</div></section>`;
  }

  const body = () => (state.index < state.round.length ? questionView() : summaryView());

  const page = () => `<div class="container tp-page tp-words">
    ${breadcrumbs([
      ["Home", "/"],
      ["PSAT / SAT", "/test-prep"],
      [test.title, `/test-prep/${test.id}`],
      ["Identify the question type"],
    ])}
    <div class="page-intro"><p class="eyebrow">Math</p><h1>Identify the question type</h1>
      <p>Ten questions to classify. The test does not indicate which method to use, so this exercise develops that decision separately.</p></div>
    <div data-tp-kind-stage>${body()}</div></div>`;

  function enhance() {
    const root = document.getElementById("main");
    if (!root) return () => {};
    const redraw = (focus) => {
      root.querySelector("[data-tp-kind-stage]").innerHTML = body();
      root.querySelector(focus)?.focus({ preventScroll: focus !== "#tp-kind-done" });
    };
    const onClick = (event) => {
      const at = (selector) => event.target.closest?.(selector);
      if (at("[data-tp-kind]")) {
        state.picked = Number(at("[data-tp-kind]").dataset.tpKind);
        const { skill, choices } = state.round[state.index];
        state.results.push({ skill, correct: choices[state.picked].id === skill.id });
        redraw("[data-tp-kind-next]");
      } else if (at("[data-tp-kind-next]")) {
        state.index += 1;
        state.picked = null;
        const more = state.index < state.round.length;
        redraw(more ? "#tp-kind-stem" : "#tp-kind-done");
        if (more)
          root
            .querySelector("[data-tp-kind-stage]")
            .scrollIntoView({ block: "nearest", behavior: "auto" });
      } else if (at("[data-tp-kind-again]")) {
        start();
        redraw("#tp-kind-stem");
      }
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }

  return { title: `Identify the question type · ${test.title}`, page, enhance, repaint };
}
