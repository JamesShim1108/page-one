// The book of a PSAT or SAT test. Its topics are the domains of the test, its sections are
// the skill lessons, and its questions are the practice questions for each skill.
import { escapeHtml as esc } from "../ui.js";
import { keepShortMath } from "../math/typeset.js";
import { answersForTest } from "../test-prep/answer-list.js";
import { blockView, showNextStep } from "../test-prep/lesson.js";
import { gridInView, stimulusView } from "../test-prep/views.js";
import { grade } from "./grading.js";
import { kindOf } from "./questions.js";
import { bookAnswer } from "./store.js";
import { checkQuestions, readingOf } from "./test-questions.js";

// A practice question keeps its item, for the text, the table, or the figure above it.
const itemQuestion = (item) => ({
  id: item.id,
  topicId: item.domainId,
  concept: item.skillId,
  prompt: keepShortMath(item.stem),
  explanation: item.explanation,
  item,
  ...(item.format === "grid-in"
    ? { format: "grid-in" }
    : {
        fixedOrder: true,
        choices: item.choices.map((choice) => keepShortMath(choice.text)),
        correctAnswer: item.choices.findIndex((choice) => choice.id === item.answer),
        choiceExplanations: item.choices.map((choice) => item.rationales[choice.id]),
      }),
});

// One typed number, with the entry rules of the digital test.
const gridIn = {
  prepare: (question) => ({ question }),
  answer: ({ question }, { given = "", problem, correct }) =>
    gridInView(
      question.item,
      {
        response: given,
        problem: problem?.text,
        checked: correct !== undefined,
        result: { correct },
      },
      correct !== undefined,
      "practice",
    ),
  read: (form) => form.querySelector("[data-tp-entry]")?.value ?? null,
  check({ question }, given) {
    const { answered, correct, problem } = grade(question, given);
    return answered ? { correct } : { problem: { text: problem } };
  },
  why: ({
    question,
  }) => `<p><strong>Accepted answers:</strong> ${question.item.acceptedAnswers
    .map((entry) => `<code>${esc(entry)}</code>`)
    .join(", ")}</p>
    <p><strong>Why:</strong> ${esc(question.explanation)}</p>`,
};

const TEST_PAGES = "PSAT and SAT";

export function testMaterial({ content, test, progress }) {
  const sectionOf = new Map(
    test.sections.flatMap((section) =>
      section.domains.map((domain) => [domain.id, section.id]),
    ),
  );
  const load = (topicId) =>
    content.testLessons(test, sectionOf.get(topicId) || "strategy");
  const questionsOf = ({ lessons, items }, topicId) =>
    topicId === "strategy" ? lessons.flatMap(checkQuestions) : items.map(itemQuestion);

  return {
    id: test.id,
    title: test.title,
    shortTitle: test.title,
    trail: [
      ["PSAT / SAT", "/test-prep"],
      [test.title, `/test-prep/${test.id}`],
    ],
    exam: "test",
    whole: `These are all the ${test.title} lessons.`,
    counted: `Every ${TEST_PAGES} question that you answer on this site counts in the same way, and it counts in all four ${TEST_PAGES} books.`,
    copy: [`/test-prep/${test.id}`, `Save a file on the ${test.title} page`],
    unitName: (unit) => unit.title,
    topicName: (code, title) => title,
    lessons: () => [`/test-learn/${test.id}`, `See the ${test.title} lessons`],
    lessonPath: (section) =>
      section.topicId === "strategy"
        ? `/test-learn/${test.id}?lesson=${section.id}`
        : `/test-skill/${test.id}?skill=${section.id}`,

    ready: Promise.resolve(),
    answers: () => answersForTest(test, progress.answers),
    async save(question, given, at) {
      const { correct } = grade(question, given);
      // A practice question also counts toward the skill and its reviews.
      if (question.item)
        progress.record(question.item, {
          correct,
          response: question.choices ? question.item.choices[given].id : given,
          now: at,
        });
      else
        progress.addAnswer({
          ...bookAnswer(question, given, at, correct),
          section: question.concept,
        });
    },
    get failed() {
      return !progress.answersSaved;
    },

    async readTopic(topicId) {
      const loaded = await load(topicId);
      return {
        blocks: new Map(
          loaded.lessons.map((lesson) => [
            lesson.skillId || lesson.id,
            readingOf(lesson),
          ]),
        ),
        questions: questionsOf(loaded, topicId),
        assets: {},
      };
    },
    async readQuestions(topicIds) {
      const loaded = await Promise.all(
        topicIds.map(async (topicId) => questionsOf(await load(topicId), topicId)),
      );
      return { questions: loaded.flat(), assets: {} };
    },
    renderText: (blocks) =>
      blocks
        .map((block) =>
          block.type === "heading"
            ? `<h3>${esc(block.title.replace(/\.$/, ""))}</h3>`
            : blockView(block),
        )
        .join("\n"),
    renderStimulus: ({ item, reading }) =>
      item ? stimulusView(item) : reading ? blockView(reading) : "",
    kindOf: (question) => (question.format === "grid-in" ? gridIn : kindOf(question)),
    // A note about a passage means little without the passage, so it stays off the sheet.
    onSheet: (section) => sectionOf.get(section.topicId) !== "rw",
    click: showNextStep,
  };
}
