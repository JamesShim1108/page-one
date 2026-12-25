// Builders and standard question stems for Reading and Writing items. Each file of items
// calls passageItems() (questions on passages) or writingItems() (conventions,
// transitions, and notes, with original texts) with its own ID prefix.

const ids = ["A", "B", "C", "D"];
export const PRECISE =
  "Which choice completes the text with the most logical and precise word or phrase?";
export const COMPLETES = "Which choice most logically completes the text?";
export const MAIN_IDEA = "Which choice best states the main idea of the text?";
export const STRUCTURE = "Which choice best describes the overall structure of the text?";
export const PURPOSE = "Which choice best states the main purpose of the text?";
export const FUNCTION =
  "Which choice best describes the function of the underlined sentence in the text as a whole?";
export const meaning = (word) =>
  `As used in the text, what does the word “${word}” most nearly mean?`;

export const passageItems = (prefix) =>
  // options: [[text, why it misses, or null for the answer], ...]
  function item(id, skillId, difficulty, text, stem, near, options, explanation) {
    const position = options.findIndex(([, why]) => why === null);
    const completes = stem === PRECISE || stem === COMPLETES;
    return {
      schemaVersion: 1,
      id: `${prefix}-${id}`,
      skillId: `rw-${skillId}`,
      difficulty,
      format: "single-select",
      ...(typeof text === "string" ? { passageId: `tp-p-${text}` } : text),
      ...(completes ? { blank: options[position][0] } : {}),
      stem,
      choices: options.map(([choice], index) => ({ id: ids[index], text: choice })),
      answer: ids[position],
      nearMiss: near,
      explanation,
      rationales: Object.fromEntries(
        options
          .map(([, why], index) => [ids[index], why])
          .filter(([, why]) => why !== null),
      ),
    };
  };

export const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
export const TRANSITION =
  "Which choice completes the text with the most logical transition?";
const goal = (aim) =>
  `The student wants to ${aim}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;
export const notes = (...lines) =>
  [
    "While researching a topic, a student has taken the following notes:",
    ...lines.map((line) => `• ${line}`),
  ].join("\n");

export function writingItems(prefix) {
  // options: [[text, why it misses, or null for the answer], ...]. In a completion item
  // the text marks the blank with [_]; it is stored whole, and the build hides the
  // answer's wording.
  function build(
    id,
    skillId,
    difficulty,
    stem,
    text,
    near,
    options,
    explanation,
    extra = {},
  ) {
    const position = options.findIndex(([, why]) => why === null);
    const { completes: asked, ...rest } = extra;
    const completes = stem === CONVENTIONS || stem === TRANSITION || asked;
    return {
      schemaVersion: 1,
      id: `${prefix}-${id}`,
      skillId,
      difficulty,
      format: "single-select",
      originalText: text.replace("[_]", options[position][0]),
      ...(completes ? { blank: options[position][0] } : {}),
      stem,
      choices: options.map(([choice], index) => ({ id: ids[index], text: choice })),
      answer: ids[position],
      nearMiss: near,
      explanation,
      rationales: Object.fromEntries(
        options
          .map(([, why], index) => [ids[index], why])
          .filter(([, why]) => why !== null),
      ),
      ...rest,
    };
  }
  return {
    build,
    boundary: (id, level, ...rest) =>
      build(id, "rw-boundaries", level, CONVENTIONS, ...rest),
    form: (id, level, ...rest) =>
      build(id, "rw-form-structure-sense", level, CONVENTIONS, ...rest),
    transition: (id, level, ...rest) =>
      build(id, "rw-transitions", level, TRANSITION, ...rest),
    synthesis: (id, level, aim, ...rest) =>
      build(id, "rw-rhetorical-synthesis", level, goal(aim), ...rest),
  };
}
