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
  blocks: blocks.map(toBlock),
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
//   extra: fields to add, such as a stimulus. { bookOnly: true } keeps the question out of
//          every quiz. Only the shrinking book asks it.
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

// Turns kit shorthand into blocks: a string is a paragraph, [title, text] is a callout,
// and an object is a ready-made block.
const toBlock = (block) =>
  typeof block === "string"
    ? { type: "paragraph", text: block }
    : Array.isArray(block)
      ? { type: "callout", title: block[0], text: block[1] }
      : block;

/**
 * courseKit({ courseId, topics, skills, learn, frqStyle })
 *   topics: { "1.1": "Topic title", ... }, exactly as the CED names them
 *   skills: { 1: "skill-id", ... }, the practice number used in question()
 *   learn: the heading over the lesson, such as "Understand the science."
 *   frqStyle: { exam, instructions, scaffold }, used by every free-response question
 */
export function courseKit({ courseId, topics, skills, learn, frqStyle }) {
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
  // Questions marked bookOnly belong to neither: the book asks them, and they are numbered
  // b1, b2, ... so that the quiz questions keep their own numbers.
  function bank(code, questions) {
    let forQuizzes = 0;
    let forBook = 0;
    const base = {
      courseId,
      unitId: `${courseId}-${unitOf(code)}`,
      topicId: topicId(code),
    };
    const nextId = (bookOnly) =>
      bookOnly ? `b${(forBook += 1)}` : `q${String((forQuizzes += 1)).padStart(2, "0")}`;
    const records = questions.map(({ extra: { bookOnly, ...extra }, ...entry }) => ({
      id: `${topicId(code)}-${nextId(bookOnly)}`,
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
      // In these courses the note is a hint for the next try, so any miss shows it.
      distinguisherIsHint: true,
      sourceIds: ["ced"],
      ...extra,
    }));
    const ids = records.map((record) => record.id).filter((id) => /-q\d+$/.test(id));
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

  // frq(unit, number, { title, headline, kind, prompt, blocks, parts, alternate, errors })
  //   parts: [{ id, ask, points: [[label, what earns it], ...], answer, review }]
  //   review: [topic code, section ID, link text]
  // Each entry in points is worth one point, so the total is the number of entries.
  function frq(unit, number, { parts, blocks, alternate, errors, kind, ...rest }) {
    const total = parts.reduce((sum, part) => sum + part.points.length, 0);
    const id = `${courseId}-${unit}-frq-${number}`;
    const name = (part) =>
      `(${part.id[0]})${part.id[1] ? ` (${"i".repeat(part.id[1])})` : ""}`;
    return {
      id,
      version: 1,
      courseId,
      unitId: `${courseId}-${unit}`,
      exerciseType: "frq",
      promptTitle: `${kind}, ${total} points`,
      instructions: frqStyle.instructions,
      note: `Original practice question in the ${frqStyle.exam} free-response format (${total} points). You score it yourself with the point-by-point rubric. It is not an official AP question or an official AP score.`,
      sourceIds: ["ced"],
      ...(blocks ? { stimulusBlocks: blocks.map(toBlock) } : {}),
      scaffold: frqStyle.scaffold.map(([label, text]) => ({ label, text })),
      responseFields: parts.map((part) => ({
        id: part.id,
        label: `Part ${name(part)}`,
        prompt: `${name(part)} ${part.ask}`,
        required: true,
        rows: 4 + 2 * (part.points.length - 1),
        placeholder: frqStyle.placeholder,
        review: [
          {
            topicId: topicId(part.review[0]),
            sectionId: part.review[1],
            label: part.review[2],
          },
        ],
      })),
      rubric: parts.flatMap((part) =>
        part.points.map(([label, guidance], index) => ({
          id: `${part.id}-p${index + 1}`,
          field: part.id,
          label: `${name(part)} ${label}`,
          points: 1,
          guidance,
        })),
      ),
      modelResponse: parts.map((part) => `${name(part)} ${part.answer}`).join("\n\n"),
      alternateModel: alternate,
      commonErrors: errors,
      ...rest,
    };
  }
  return { lesson, bank, mix, frq };
}
