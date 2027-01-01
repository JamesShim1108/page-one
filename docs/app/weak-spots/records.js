// Turns saved work into the records that rank.js reads.
import { createQuizEngine } from "../quiz/engine.js";
import { isFree } from "../quiz/free.js";
import { missCount } from "../test-prep/progress.js";
import { scopeItems } from "../test-prep/practice.js";

const grader = createQuizEngine({});

const time = (...values) => {
  for (const value of values) {
    const parsed = value ? Date.parse(value) : NaN;
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
};

// An answer counts once the student has seen whether it was right. A blank does not
// count, and neither does an answer in a test that is still open.
function wasGraded(attempt, question, response) {
  if (!grader.answered(attempt, question.id)) return false;
  if (attempt.status === "complete" || attempt.complete) return true;
  if (attempt.feedbackMode === "test") return false;
  return (
    response.feedbackRevealed === true ||
    (isFree(question) && typeof response.correct === "boolean")
  );
}

// Every graded answer in these attempts, oldest first.
export function gradedAnswers(attempts = []) {
  const answers = [];
  for (const attempt of attempts)
    for (const question of attempt.questionSnapshot?.questions || []) {
      const response = grader.responseFor(attempt, question.id);
      if (!response || !wasGraded(attempt, question, response)) continue;
      answers.push({
        question,
        quizId: attempt.quizId,
        choice: response.selectedChoiceIndex,
        values: response.values,
        correct: grader.isCorrect(attempt, question.id),
        at: time(response.checkedAt, attempt.completedAt, attempt.startedAt),
      });
    }
  return answers.sort((left, right) => left.at - right.at);
}

export function courseRecords(attempts = []) {
  const records = new Map();
  for (const { question, quizId, correct, at } of gradedAnswers(attempts)) {
    const record = records.get(question.id) || {
      id: question.id,
      topicId: question.topicId || "",
      sectionId: question.concept || "",
      quizIds: [],
      answers: 0,
      misses: 0,
      streak: 0,
      lastMissed: 0,
    };
    if (!record.quizIds.includes(quizId)) record.quizIds.push(quizId);
    record.answers += 1;
    record.streak = correct ? record.streak + 1 : 0;
    if (!correct) {
      record.misses += 1;
      record.lastMissed = at;
    }
    records.set(question.id, record);
  }
  return [...records.values()];
}

// On the PSAT and SAT, a domain is the topic and its skills are the sections.
export function testRecords(items, test, progress, scope = {}) {
  return scopeItems(items, test, scope)
    .filter((item) => progress.items[item.id])
    .map((item) => {
      const saved = progress.items[item.id];
      const misses = missCount(saved);
      return {
        id: item.id,
        topicId: item.domainId,
        sectionId: item.skillId,
        answers: Math.max(saved.tries || 0, misses, 1),
        misses,
        streak: saved.streak || 0,
        lastMissed: saved.last || 0,
      };
    });
}
