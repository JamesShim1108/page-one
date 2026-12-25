// Builder and standard question stems for Reading and Writing items on passages.
// Each file of items calls passageItems() with its own ID prefix.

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
