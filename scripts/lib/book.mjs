// Compiles the reading of a course into a book that gets shorter: for each lesson
// section, how long it is, the sentence it folds into, and the questions that can
// check it. A course opts in with a book.js file.
import { requireText, requireValue } from "./validate.mjs";

// Folding a section takes two right answers, so each section needs two questions.
export const QUESTIONS_TO_FOLD = 2;

const LEVEL = { "Quick check": 0, Core: 0, Apply: 1, Challenge: 2 };

const countWords = (text) => String(text).trim().split(/\s+/).filter(Boolean).length;

// What a student reads on the page: the heading, the prose, and the captions. The
// takeaway is left out because it appears only after the section folds.
export function sectionWords(section) {
  return [
    section.title,
    ...section.blocks.flatMap((block) => [
      block.title,
      block.text,
      block.caption,
      block.prompt,
    ]),
  ]
    .filter((text) => typeof text === "string")
    .reduce((sum, text) => sum + countWords(text), 0);
}

// `reservedIds` are questions that a Practice Test or a mock exam uses. The book never
// asks them, so a student still meets those tests fresh.
export function compileBook({ book, course, units, reservedIds, location }) {
  requireValue(book.schemaVersion === 1, location, "schemaVersion must be 1");
  let words = 0;
  let sections = 0;
  const compiled = units.map(({ unit, topics }) => ({
    id: unit.id,
    number: unit.number,
    title: unit.title,
    topics: topics.map(({ lesson, bank }) => ({
      id: lesson.id,
      code: lesson.code,
      title: lesson.title,
      sections: lesson.sections.map((section) => {
        const here = `${location}: ${lesson.id}/${section.id}`;
        requireText(section.takeaway, here);
        const questionIds = bank.questions
          .filter(
            (question) =>
              question.concept === section.id &&
              Array.isArray(question.choices) &&
              !reservedIds.has(question.id),
          )
          .sort((a, b) => (LEVEL[a.difficulty] ?? 1) - (LEVEL[b.difficulty] ?? 1))
          .map((question) => question.id);
        requireValue(
          questionIds.length >= QUESTIONS_TO_FOLD,
          here,
          `the book needs ${QUESTIONS_TO_FOLD} questions that no Practice Test or mock exam uses (found ${questionIds.length})`,
        );
        const size = sectionWords(section);
        words += size;
        sections += 1;
        return {
          id: section.id,
          title: section.title,
          takeaway: section.takeaway,
          words: size,
          foldedWords: countWords(section.takeaway),
          questionIds,
        };
      }),
    })),
  }));
  return {
    schemaVersion: 1,
    courseId: course.id,
    words,
    sections,
    units: compiled,
  };
}
