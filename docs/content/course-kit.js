// Builders shared by courses whose topics are lessons plus multiple-choice banks
// (AP Psychology, AP Calculus AB, AP Chemistry, AP Environmental Science). Each topic
// lists only what is unique to it; these add identity, ownership, and quiz wiring.
// Runs at build time only.

export { order, sort } from "./activities.js";

// blocks: a string is a paragraph, [title, text] is a callout, and an object is a
// ready-made block.
export const section = (id, title, blocks, takeaway) => ({
  id,
  title,
  conceptTitle: title,
  blocks: blocks.map((block) =>
    typeof block === "string"
      ? { type: "paragraph", text: block }
      : Array.isArray(block)
        ? { type: "callout", title: block[0], text: block[1] }
        : block,
  ),
  takeaway,
});

export const table = (caption, columns, rows) => ({
  type: "table",
  caption,
  columns,
  rows,
});
// Tables and graphs shown above a question. Data made up for practice says so.
export const stimulus = (...blocks) => ({ stimulusBlocks: blocks });

// question(section, practice, level, prompt, options, nearMiss, explanation, distinguisher, extra)
//   options: [[choice, why it misses, or null for the answer], ...] in display order
//   nearMiss: letter of the most tempting wrong choice
//   distinguisher: what separates that choice from the answer
export const question = (
  section,
  practice,
  difficulty,
  prompt,
  options,
  nearMiss,
  explanation,
  distinguisher,
  extra = {},
) => ({
  section,
  practice,
  difficulty,
  prompt,
  options,
  nearMiss,
  explanation,
  distinguisher,
  extra,
});

/**
 * courseKit({ courseId, topics, skills, learn })
 *   topics: { "1.1": "Topic title", ... }, exactly as the CED names them
 *   skills: { 1: "skill-id", ... }, the practice number used in question()
 *   learn: the heading over the lesson, such as "Understand the science."
 */
export function courseKit({ courseId, topics, skills, learn }) {
  const topicId = (code) => `${courseId}-${code.replace(".", "-")}`;
  const unitOf = (code) => code.split(".")[0];
  const slug = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  // terms: { Term: "definition", ... }
  function lesson(code, { sections, connections, terms, sourceIds = [], ...rest }) {
    if (!topics[code]) throw new Error(`Topic ${code} is not in the ${courseId} kit`);
    return {
      schemaVersion: 1,
      id: topicId(code),
      courseId,
      unitId: `${courseId}-${unitOf(code)}`,
      order: Number(code.split(".")[1]),
      code,
      title: topics[code],
      period: `Unit ${unitOf(code)}`,
      status: "ready",
      labels: {
        goals: "AP learning objectives",
        learn,
        context: "Where this fits.",
      },
      vocabulary: Object.entries(terms).map(([term, definition]) => ({
        id: `${topicId(code)}-${slug(term)}`,
        topicId: topicId(code),
        term,
        definition,
      })),
      sections,
      connections: connections.map((connection, index) => ({
        id: `c${index + 1}`,
        ...connection,
      })),
      sourceIds: ["ced", ...sourceIds],
      ...rest,
    };
  }

  // The first three questions make the quick check, and the rest make the topic quiz.
  function bank(code, questions) {
    const base = {
      courseId,
      unitId: `${courseId}-${unitOf(code)}`,
      topicId: topicId(code),
    };
    const records = questions.map((entry, index) => ({
      id: `${topicId(code)}-q${String(index + 1).padStart(2, "0")}`,
      topicId: topicId(code),
      concept: entry.section,
      difficulty: entry.difficulty,
      skill: skills[entry.practice],
      prompt: entry.prompt,
      choices: entry.options.map(([choice]) => choice),
      correctAnswer: entry.options.findIndex(([, why]) => why === null),
      explanation: entry.explanation,
      choiceExplanations: entry.options.map(([, why]) => why ?? entry.explanation),
      nearMissIndex: "ABCD".indexOf(entry.nearMiss),
      distinguisher: entry.distinguisher,
      sourceIds: ["ced"],
      ...entry.extra,
    }));
    const ids = records.map((record) => record.id);
    return {
      questions: records,
      quizzes: [
        {
          id: `${topicId(code)}-quick`,
          ...base,
          title: `Topic ${code} quick check`,
          quizType: "quick",
          questionIds: ids.slice(0, 3),
        },
        {
          id: `${topicId(code)}-quiz`,
          ...base,
          title: `${topics[code]} topic quiz`,
          quizType: "topic",
          customPractice: true,
          questionIds: ids.slice(3),
        },
      ],
    };
  }

  // A unit quiz that interleaves topics: mix("1.3", [4, 7]) picks questions 4 and 7.
  const mix = (code, numbers) => ({
    topicId: topicId(code),
    questionIds: numbers.map(
      (number) => `${topicId(code)}-q${String(number).padStart(2, "0")}`,
    ),
  });
  return { lesson, bank, mix };
}
