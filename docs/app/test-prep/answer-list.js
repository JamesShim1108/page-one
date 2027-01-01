// Every checked answer on the PSAT and SAT pages, as a list that only grows. The books that
// get shorter are worked out from it (see ../book/engine.js). The list is kept apart from the
// progress record, so a browser with no room left for the list can still save progress.
import { joinAnswers, sectionKey } from "../book/engine.js";

export const ANSWERS_KEY = "page-one:test-prep:book";
const LAST_BOOK_KEY = "page-one:test-prep:book-test";
const VERSION = 1;

// One line of the list. Its section is the skill. A miss keeps what the student answered and
// why it is wrong, which become a margin note.
export function itemAnswer(item, { correct, response, at }) {
  const line = { questionId: item.id, section: item.skillId, correct, at };
  if (correct) return line;
  const choice = item.choices?.find((entry) => entry.id === response);
  if (choice)
    return {
      ...line,
      picked: choice.text,
      note: item.rationales?.[response] || item.explanation || "",
    };
  return {
    ...line,
    ...(response ? { picked: String(response), typed: true } : {}),
    note: item.explanation || "",
  };
}

// Practice from before the list existed left only the last answer to each question. A correct
// guess does not show that the student knows the skill, so it is left out.
export function answersBefore(items = {}) {
  return Object.entries(items)
    .filter(
      ([, item]) => item?.skill && item.last > 0 && (!item.correct || item.streak > 0),
    )
    .map(([questionId, item]) => ({
      questionId,
      section: item.skill,
      correct: item.correct === true,
      at: item.last,
    }));
}

const text = (value, limit) =>
  typeof value === "string" && value ? value.slice(0, limit) : undefined;

// A saved file can hold anything, so only known fields with sensible values are kept.
export function cleanAnswers(list) {
  return joinAnswers(
    (Array.isArray(list) ? list : []).filter(
      (line) =>
        /^[a-z0-9-]{1,80}$/.test(line?.questionId) &&
        /^[a-z0-9-]{1,80}$/.test(line.section) &&
        line.at > 0,
    ),
  ).map(({ questionId, section, correct, at, picked, note, typed }) => ({
    questionId,
    section,
    correct,
    at,
    ...(text(picked, 600) ? { picked: text(picked, 600) } : {}),
    ...(text(note, 1200) ? { note: text(note, 1200) } : {}),
    ...(typed === true ? { typed } : {}),
  }));
}

export function readAnswers(storage, items) {
  try {
    const saved = JSON.parse(storage?.getItem(ANSWERS_KEY) || "null");
    if (saved?.version === VERSION) return joinAnswers(saved.answers || []);
  } catch {
    // An unreadable list starts again from the progress record.
  }
  return answersBefore(items);
}

export const writeAnswers = (storage, answers) =>
  storage.setItem(ANSWERS_KEY, JSON.stringify({ version: VERSION, answers }));

// Another tab may have saved since this page opened, so each save reads the list again.
export function createAnswerList({ storage }) {
  let unsaved = [];
  return {
    get saved() {
      return !unsaved.length;
    },
    read: (items) => joinAnswers(readAnswers(storage, items), unsaved),
    add(line, items) {
      unsaved = [...unsaved, line];
      try {
        writeAnswers(storage, joinAnswers(readAnswers(storage, items), unsaved));
        unsaved = [];
      } catch {
        // The lines stay in this page and are tried again with the next answer.
      }
    },
  };
}

// The list names skills. A book names a section by its domain and its skill, and lessons on
// strategy belong to no domain. Skills that are not on this test are left out.
export function answersForTest(test, answers) {
  const domains = new Map(
    test.sections.flatMap((section) =>
      section.domains.flatMap((domain) =>
        domain.skills.map((skill) => [skill.id, domain.id]),
      ),
    ),
  );
  return answers
    .map((line) => ({
      line,
      domain:
        domains.get(line.section) || (/^strategy-/.test(line.section) ? "strategy" : ""),
    }))
    .filter(({ domain }) => domain)
    .map(({ line, domain }) => ({ ...line, section: sectionKey(domain, line.section) }));
}

// The four books share their answers. The home page shows the one that the student opens.
export function lastBook(storage) {
  try {
    return storage?.getItem(LAST_BOOK_KEY) || "";
  } catch {
    return "";
  }
}
export function keepLastBook(storage, testId) {
  try {
    storage?.setItem(LAST_BOOK_KEY, testId);
  } catch {
    // The home page then shows no PSAT or SAT book.
  }
}
