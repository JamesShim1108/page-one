// Saves the checks that a student answers in the book: one record for each course, as a
// list that only grows. Folding is worked out from the list (see engine.js), so two copies
// of the list can always be joined without losing work.
import { courseNamespace } from "../storage/adapter.js";
import { isFree } from "../quiz/free.js";
import { gradedAnswers } from "../weak-spots/records.js";
import { BOOK_RECORD_KIND, joinAnswers, sectionKey } from "./engine.js";
import { grade, missOf } from "./grading.js";

const list = (payload) => (Array.isArray(payload?.answers) ? payload.answers : []);

// One line of the list. `given` is a choice, or the text in each box of a typed question. A
// miss keeps it, with the reason that it is wrong, and the two become a margin note.
export function bookAnswer(
  question,
  given,
  at,
  correct = grade(question, given).correct,
) {
  return {
    questionId: question.id,
    section: sectionKey(question.topicId, question.concept),
    correct,
    at,
    // Which numbers a typed question had.
    ...(Number.isInteger(question.variant) ? { variant: question.variant } : {}),
    ...(correct ? {} : missOf(question, given)),
  };
}

// Answers from quizzes elsewhere on the site count in the book too.
export function quizAnswers(attempts) {
  return gradedAnswers(attempts)
    .filter(({ question }) => question.topicId && question.concept)
    .map(({ question, choice, values, at, correct }) =>
      bookAnswer(question, isFree(question) ? values : choice, at, correct),
    );
}

export function createBookStore({ adapter, courseId }) {
  const namespace = courseNamespace(courseId);
  const spec = {
    namespace,
    kind: BOOK_RECORD_KIND,
    recordId: courseId,
    courseId,
    contentIdentity: courseId,
  };
  let answers = [];
  let epochs = {};
  let failed = false;
  let saving = Promise.resolve();

  const ready = (async () => {
    const scopes = [namespace, "all"];
    const found = await Promise.all(scopes.map((scope) => adapter.getResetEpoch(scope)));
    epochs = Object.fromEntries(scopes.map((scope, index) => [scope, found[index]]));
    answers = joinAnswers(list((await adapter.read(spec))?.payload));
  })().catch(() => {
    failed = true;
  });

  // Another tab may have saved since this list was read, so each save joins the two. A
  // list that was cleared in another tab is not brought back.
  async function persist() {
    for (let turn = 0; turn < 3; turn += 1) {
      const saved = await adapter.read(spec);
      answers = joinAnswers(list(saved?.payload), answers);
      const result = await adapter.write(
        { ...spec, payload: { schemaVersion: 1, courseId, answers } },
        { expectedRevision: saved?.recordRevision || 0, expectedEpochs: epochs },
      );
      if (result.ok) return true;
      if (result.status !== "conflict" || result.reset) return false;
    }
    return false;
  }

  return {
    ready,
    get answers() {
      return answers;
    },
    // True when the last save did not reach this browser's storage.
    get failed() {
      return failed;
    },
    add(answer) {
      answers = joinAnswers(answers, [answer]);
      saving = saving
        .then(persist)
        .catch(() => false)
        .then((ok) => {
          failed = !ok;
        });
      return saving;
    },
    flush: () => saving,
  };
}
