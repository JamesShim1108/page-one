// Compiles reading into a book that gets shorter: for each section, how long it is, the
// line it folds into, and the questions that can check it. A course opts in with a book.js
// file, and every PSAT/SAT test has a book made from its lessons.
import { requireText, requireValue } from "./validate.mjs";
import { checkQuestions, readingOf } from "../../docs/app/book/test-questions.js";

// Folding a section takes two right answers, so each section needs two questions. A question
// with a typed answer has several versions with different numbers, and each one counts.
export const QUESTIONS_TO_FOLD = 2;

const LEVEL = {
  "Quick check": 0,
  Core: 0,
  Apply: 1,
  Challenge: 2,
  easy: 0,
  medium: 1,
  hard: 2,
};

const countWords = (text) => String(text).trim().split(/\s+/).filter(Boolean).length;

// What a student reads in one block: the prose, the captions, the cells of a table, and
// the lines of a list or of a worked example. Activities count only for their prompt.
const blockText = (block) => [
  block.title,
  block.text,
  block.caption,
  block.prompt,
  block.attribution,
  block.note,
  ...(block.columns || []),
  ...(block.rows || []).flat(),
  ...(block.type === "list" ? block.items : []),
  ...(block.type === "example"
    ? block.steps.flatMap((step) => [step.move, step.why])
    : []),
  ...(block.type === "pair" ? [block.wrong, block.right] : []).flatMap((side) => [
    side.text,
    side.why,
  ]),
  ...(block.figure ? [block.figure.title, block.figure.note] : []),
];

// The takeaway is left out because it appears only after the section folds.
export function sectionWords(section) {
  return [section.title, ...section.blocks.flatMap(blockText)]
    .filter((text) => ["string", "number"].includes(typeof text))
    .reduce((sum, text) => sum + countWords(text), 0);
}

// units: [{ id, number, title, topics: [{ id, code, title, sections }] }], and a section is
// { id, title, blocks, takeaway, questions }, with its questions in the order to ask them.
function assemble(units, location) {
  let words = 0;
  let sections = 0;
  const compiled = units.map(({ topics, ...unit }) => ({
    ...unit,
    topics: topics.map(({ sections: list, ...topic }) => ({
      ...topic,
      sections: list.map((section) => {
        const here = `${location}: ${topic.id}/${section.id}`;
        const { id, title, takeaway, questions } = section;
        requireText(takeaway, here);
        const found = questions.reduce(
          (sum, question) => sum + (question.variants?.length || 1),
          0,
        );
        requireValue(
          found >= QUESTIONS_TO_FOLD,
          here,
          `the book needs ${QUESTIONS_TO_FOLD} questions that no Practice Test or mock exam uses (found ${found})`,
        );
        const size = sectionWords(section);
        words += size;
        sections += 1;
        return {
          id,
          title,
          takeaway,
          words: size,
          // A section of one short line can have a main point that is just as long.
          foldedWords: Math.min(size, countWords(takeaway)),
          questionIds: questions.map((question) => question.id),
        };
      }),
    })),
  }));
  return { words, sections, units: compiled };
}

// The book can show a question with choices and a question with a typed answer.
const canAsk = (question) =>
  Array.isArray(question.choices) || question.format === "free";

// `reservedIds` are questions that a Practice Test or a mock exam uses. The book never
// asks them, so a student still meets those tests fresh.
export function compileBook({ book, course, units, reservedIds, location }) {
  requireValue(book.schemaVersion === 1, location, "schemaVersion must be 1");
  const compiled = assemble(
    units.map(({ unit, topics }) => ({
      id: unit.id,
      number: unit.number,
      title: unit.title,
      topics: topics.map(({ lesson, bank }) => ({
        id: lesson.id,
        code: lesson.code,
        title: lesson.title,
        sections: lesson.sections.map((section) => ({
          ...section,
          questions: bank.questions
            .filter(
              (question) =>
                question.concept === section.id &&
                canAsk(question) &&
                !reservedIds.has(question.id),
            )
            .sort((a, b) => (LEVEL[a.difficulty] ?? 1) - (LEVEL[b.difficulty] ?? 1)),
        })),
      })),
    })),
    location,
  );
  return { schemaVersion: 1, courseId: course.id, ...compiled };
}

// An easy question, two of medium difficulty, and a hard one, and then the same again. A
// section that comes back four times is checked at every level.
function byTurns(items) {
  const pools = { easy: [], medium: [], hard: [] };
  for (const item of items) pools[item.difficulty].push(item);
  const order = [];
  while (order.length < items.length)
    for (const level of ["easy", "medium", "medium", "hard"]) {
      const item = pools[level].shift();
      if (item) order.push(item);
    }
  return order;
}

const lessonSection = (id, title, lesson, questions) => ({
  id,
  title,
  blocks: readingOf(lesson),
  takeaway: lesson.recap.join(" "),
  questions,
});

// The book of one test. Its units are the sections of the test, its topics are the domains,
// and each skill lesson is one section. `items` are the practice questions of this test.
export function compileTestBook({ test, lessons, strategy, items }) {
  const location = `test-prep: the ${test.title} book`;
  const units = test.sections.map((section) => ({
    id: section.id,
    title: section.title,
    topics: section.domains.map((domain) => ({
      id: domain.id,
      code: "",
      title: domain.title,
      sections: domain.skills.map((skill) => {
        const lesson = lessons.find((entry) => entry.skillId === skill.id);
        requireValue(lesson, location, `${skill.id} has no lesson`);
        return lessonSection(
          skill.id,
          skill.title,
          lesson,
          byTurns(items.filter((item) => item.skillId === skill.id)),
        );
      }),
    })),
  }));
  if (strategy.length)
    units.push({
      id: "strategy",
      title: "Test-taking strategy",
      topics: [
        {
          id: "strategy",
          code: "",
          title: "Test-taking strategy",
          sections: strategy.map((lesson) =>
            lessonSection(lesson.id, lesson.title, lesson, checkQuestions(lesson)),
          ),
        },
      ],
    });
  return {
    schemaVersion: 1,
    testId: test.id,
    ...assemble(
      units.map((unit, index) => ({ ...unit, number: index + 1 })),
      location,
    ),
  };
}
