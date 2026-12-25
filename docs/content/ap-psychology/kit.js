// Builders for AP Psychology topics. Each topic lists only what is unique to it;
// these add identity, ownership, and quiz wiring. Runs at build time only.

const courseId = "psych";
const TOPICS = {
  1.1: "Interaction of Heredity and Environment",
  1.2: "Overview of the Nervous System",
  1.3: "The Neuron and Neural Firing",
  1.4: "The Brain",
  1.5: "Sleep",
  1.6: "Sensation",
};
const topicId = (code) => `${courseId}-${String(code).replace(".", "-")}`;
const unitOf = (code) => String(code).split(".")[0];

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
// items: [[text, group index, why], ...]
export const sort = (title, prompt, bins, items) => ({
  type: "sort",
  title,
  prompt,
  bins,
  items: items.map(([text, bin, why]) => ({ text, bin, why })),
});
export const order = (title, prompt, steps, why) => ({
  type: "order",
  title,
  prompt,
  steps,
  why,
});

// terms: { Term: "definition", ... }
export function lesson(code, { sections, connections, terms, sourceIds = [], ...rest }) {
  return {
    schemaVersion: 1,
    id: topicId(code),
    courseId,
    unitId: `${courseId}-${unitOf(code)}`,
    order: Number(String(code).split(".")[1]),
    code: String(code),
    title: TOPICS[code],
    period: `Unit ${unitOf(code)}`,
    status: "ready",
    labels: {
      goals: "AP learning objectives",
      learn: "Understand the science.",
      context: "Where this fits.",
    },
    vocabulary: Object.entries(terms).map(([term, definition]) => ({
      id: `${topicId(code)}-${term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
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

const SKILLS = {
  1: "concept-application",
  2: "research-methods",
  3: "data-interpretation",
  4: "argumentation",
};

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

// The first three questions make the quick check, and the rest make the topic quiz.
export function bank(code, questions) {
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
    skill: SKILLS[entry.practice],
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
        title: `${TOPICS[code]} topic quiz`,
        quizType: "topic",
        customPractice: true,
        questionIds: ids.slice(3),
      },
    ],
  };
}
