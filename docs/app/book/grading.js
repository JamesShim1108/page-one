// Grades an answer in the book, and says what a miss should leave in the margin. An answer
// is the index of a choice, the text in each box of a typed question, or one typed number.
// No DOM here.
import { gradeField, gradeQuestion } from "../practice/answers.js";
import { isFree } from "../quiz/free.js";
import { checkResponse } from "../test-prep/engine.js";

const entered = (values, field) => String(values[field.id] ?? "").trim();

export function grade(question, given) {
  if (isFree(question)) return gradeQuestion(question, given);
  if (question.format === "grid-in") return checkResponse(question.item, given);
  return { correct: given === question.correctAnswer };
}

// "x =" and "Period:" stand in front of what was typed. Another label needs a colon, and
// one box alone needs no label.
function labelled(field, value, alone) {
  const label = field.label || "";
  if (/[=≈:]\s*$/.test(label)) return `${label} ${value}`;
  return label && !alone ? `${label}: ${value}` : value;
}

// Only the boxes that are wrong. When a longer question has one line of the solution for
// each part, only the lines of those parts are needed.
function typedMiss(question, values = {}) {
  const parts = question.parts || [];
  const wrong = parts.map(({ fields = [] }) =>
    fields.filter(
      (field) =>
        entered(values, field) &&
        gradeField(field, values[field.id]).status !== "correct",
    ),
  );
  const fields = wrong.flat();
  const steps = question.solution || [];
  const own =
    fields.length && parts.length > 2 && steps.length === parts.length
      ? steps.filter((_, index) => wrong[index].length)
      : steps;
  const alone = parts.flatMap((part) => part.fields || []).length === 1;
  return {
    typed: true,
    picked: fields
      .map((field) => labelled(field, entered(values, field), alone))
      .join("; "),
    note: own.join(" ") || question.explanation || "",
  };
}

// { picked, note } and, for a typed answer, typed: true.
export function missOf(question, given) {
  if (isFree(question)) return typedMiss(question, given);
  return {
    picked: String(question.choices?.[given] ?? ""),
    note: question.choiceExplanations?.[given] || question.explanation || "",
  };
}
