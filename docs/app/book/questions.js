// The kinds of question that the book asks. Each kind can
//   prepare(question, section)  choose the order or the version that this student gets
//   answer(asked, state)        draw the choices or the boxes
//   read(form, asked)           read what the student gave, or null if nothing is chosen
//   check(asked, given)         { correct }, or { problem } for an answer that cannot be read
//   why(asked, state)           explain the result
// `state` is {} before a check, and { given, problem } or { given, correct } after it.
import { escapeHtml as esc } from "../ui.js";
import { flattenQuestion, isFree, questionFieldIds } from "../quiz/free.js";
import { freeQuestionBody, solutionView } from "../quiz/free-views.js";
import { choiceOrder, chooseVariant } from "./engine.js";
import { grade } from "./grading.js";

const LETTERS = "ABCDEF";

function choice(asked, index, position, { given, correct }) {
  const { question, name } = asked;
  const done = correct !== undefined;
  const right = done && index === question.correctAnswer;
  const wrong = done && !right && index === given;
  return `<label class="choice ${right ? "correct" : wrong ? "incorrect" : ""}">
    <input type="radio" name="${esc(name)}" value="${index}" required ${done ? "disabled" : ""} ${given === index ? "checked" : ""}>
    <span class="choice-letter" aria-hidden="true">${LETTERS[position]}</span><span>${esc(question.choices[index])}</span>
    ${right ? '<span class="answer-mark">✓ Correct</span>' : wrong ? '<span class="answer-mark">✗ Your answer</span>' : ""}</label>`;
}

const choices = {
  prepare: (question, section) => ({
    question,
    name: `book-choice-${section.id}`,
    // The choices of the PSAT and SAT stand in a fixed order, such as least to greatest.
    order: question.fixedOrder
      ? question.choices.map((_, index) => index)
      : choiceOrder(
          question.id,
          question.choices.length,
          section.answers.filter((answer) => answer.questionId === question.id).length,
        ),
  }),
  answer: (asked, state) =>
    `<fieldset class="choices" aria-labelledby="${esc(asked.promptId)}">${asked.order.map((index, position) => choice(asked, index, position, state)).join("")}</fieldset>`,
  read(form) {
    const chosen = form.querySelector(".choices input:checked");
    return chosen ? Number(chosen.value) : null;
  },
  check: ({ question }, given) => grade(question, given),
  why({ question }, { given, correct }) {
    const reason = question.choiceExplanations?.[given];
    return `${!correct && reason ? `<p><strong>Your choice:</strong> ${esc(reason)}</p>` : ""}
    <p><strong>${correct ? "Why:" : "Correct answer:"}</strong> ${esc(question.explanation)}</p>`;
  },
};

// Several questions can stand on one page, so the name of each box starts with the section.
const withOwnBoxes = (question, prefix) => ({
  ...question,
  parts: question.parts.map((part) => ({
    ...part,
    fields: part.fields.map((field) => ({ ...field, id: `${prefix}-${field.id}` })),
  })),
});

const typed = {
  prepare(question, section) {
    const variant = chooseVariant(section, question.id, question.variants.length);
    return { question: withOwnBoxes(flattenQuestion(question, variant), section.id) };
  },
  answer({ question }, { given = {}, problem, correct }) {
    const done = correct !== undefined;
    const { fields } = done ? grade(question, given) : {};
    const marks = Object.fromEntries(
      Object.entries(fields || {}).map(([id, { status }]) => [
        id,
        status === "correct" ? "ok" : "no",
      ]),
    );
    const { area } = freeQuestionBody(
      { feedbackMode: "practice", quizId: "" },
      question,
      {
        values: given,
        marks,
        messages: problem?.messages || {},
        solved: correct === true,
        revealed: correct === false,
      },
      question.id,
    );
    return `${area}${problem ? `<p class="book-problem" role="alert">${esc(problem.text)}</p>` : ""}`;
  },
  read(form, { question }) {
    const values = {};
    for (const id of questionFieldIds(question)) {
      const boxes = [...form.querySelectorAll("[data-free-field]")].filter(
        (box) => box.dataset.freeField === id,
      );
      const box = boxes.find((item) => item.type !== "radio" || item.checked);
      if (box) values[id] = box.value;
    }
    return values;
  },
  // An empty box, or one that cannot be read, does not count as an answer.
  check({ question }, given) {
    const { correct, fields } = grade(question, given);
    const unread = Object.entries(fields).filter(
      ([, { status }]) => status === "invalid",
    );
    if (unread.length)
      return {
        problem: {
          text: "One of your answers could not be read. Correct it, and check again.",
          messages: Object.fromEntries(unread.map(([id, { message }]) => [id, message])),
        },
      };
    if (Object.values(fields).some(({ status }) => status === "empty"))
      return { problem: { text: "Answer every part before you check." } };
    return { correct };
  },
  why: ({ question }) => solutionView(question),
};

export const kindOf = (question) => (isFree(question) ? typed : choices);
