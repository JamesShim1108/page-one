// One question at the end of each reading section, and a takeaway the student
// recalls before seeing it. Both turn reading into retrieval practice.
// Questions come from the topic's bank. One that no quiz uses is preferred; if
// there is none, a topic-quiz question is borrowed and marked, so meeting it
// again later is a spaced second try.
import { escapeHtml as esc } from "../ui.js";

const LEVEL = { Core: 0, Apply: 1, Challenge: 2 };

export function spotCheckFor(bank, sectionId) {
  if (!bank) return null;
  const idsIn = (type) =>
    new Set(
      bank.quizzes
        .filter((quiz) => quiz.quizType === type)
        .flatMap((quiz) => quiz.questionIds),
    );
  const quick = idsIn("quick");
  const quiz = idsIn("topic");
  const concepts = new Set(
    Object.values(bank.concepts)
      .filter((concept) => (concept.section || concept.sectionId) === sectionId)
      .map((concept) => concept.id),
  );
  const open = bank.questions.filter(
    (question) =>
      concepts.has(question.concept) &&
      !quick.has(question.id) &&
      !question.stimulus &&
      !question.stimulusBlocks &&
      Array.isArray(question.choices),
  );
  const level = (question) => LEVEL[question.difficulty] ?? 1;
  const [first] = open.sort(
    (left, right) =>
      Number(quiz.has(left.id)) - Number(quiz.has(right.id)) ||
      level(left) - level(right),
  );
  return first ? { ...first, returns: quiz.has(first.id) } : null;
}

export function spotCheckView(question) {
  if (!question) return "";
  return `<div class="spot-check" data-spot-check data-answer="${question.correctAnswer}" role="group" aria-label="Check yourself">
    <p class="spot-check-prompt"><span>Check yourself</span>${esc(question.prompt)}</p>
    <div class="spot-check-choices">${question.choices.map((choice, index) => `<button type="button" data-spot-choice="${index}">${esc(choice)}</button>`).join("")}</div>
    <p class="spot-check-note" aria-live="polite" data-spot-note></p>
    <template>${esc(question.explanation)}${question.returns ? " You will see this one again in the topic quiz." : ""}</template>
  </div>`;
}

export function recallView(takeaway) {
  return `<details class="recall"><summary>Pause. What was the main point? <span>Say it, then check.</span></summary><p class="note"><strong>Remember:</strong> ${takeaway}</p></details>`;
}

// One listener serves every lesson, because sections are redrawn with the page.
function uncover(definition) {
  definition.removeAttribute("role");
  definition.removeAttribute("aria-label");
  definition.tabIndex = -1;
}

// Key terms: cover every definition, then uncover them one at a time.
export function installTermCover(root) {
  root.addEventListener("change", (event) => {
    if (!event.target.matches?.("[data-terms-cover]")) return;
    const list = event.target.closest(".lesson-section").querySelector(".terms");
    list.classList.toggle("is-covered", event.target.checked);
    for (const definition of list.querySelectorAll("dd")) {
      if (!event.target.checked) {
        uncover(definition);
        continue;
      }
      definition.tabIndex = 0;
      definition.setAttribute("role", "button");
      definition.setAttribute("aria-label", "Show definition");
    }
  });
  root.addEventListener("click", (event) => {
    const definition = event.target.closest?.(".terms.is-covered dd[role]");
    if (definition) uncover(definition);
  });
  root.addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) return;
    if (!event.target.matches?.(".terms.is-covered dd[role]")) return;
    event.preventDefault();
    uncover(event.target);
  });
}

export function installSpotChecks(root) {
  installTermCover(root);
  root.addEventListener("click", (event) => {
    // On touch screens a tap on a paragraph opens its small toolbar.
    const block = event.target.closest?.(".reading-block");
    if (block && !event.target.closest("a, button, summary, input, [role=button]")) {
      const open = block.classList.contains("is-tapped");
      for (const other of root.querySelectorAll(".reading-block.is-tapped"))
        other.classList.remove("is-tapped");
      block.classList.toggle("is-tapped", !open);
    }
    const button = event.target.closest?.("[data-spot-choice]");
    const box = button?.closest("[data-spot-check]");
    if (!box) return;
    const right = button.dataset.spotChoice === box.dataset.answer;
    const note = box.querySelector("[data-spot-note]");
    button.classList.add(right ? "is-right" : "is-wrong");
    if (right) {
      for (const other of box.querySelectorAll("[data-spot-choice]"))
        other.disabled = true;
      box.classList.add("is-solved");
      note.textContent = box.querySelector("template").content.textContent;
    } else {
      button.disabled = true;
      note.textContent = "Not that one. Look back at the section, then try again.";
    }
  });
}
