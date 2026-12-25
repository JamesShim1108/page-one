// Builders for math items. Each file of items calls mathKit() with its own ID prefix.

const ids = ["A", "B", "C", "D"];
export const letters = (list) =>
  Object.fromEntries(list.map((value, index) => [ids[index], value]));

export function mathKit(prefix) {
  // choice(id, skill, difficulty, { stem, options: [[text, why or null], ...], near, ... })
  // The option whose reason is null is the answer.
  const choice = (id, skill, difficulty, { options, near, values, ...rest }) => ({
    schemaVersion: 1,
    id: `${prefix}-${id}`,
    skillId: `math-${skill}`,
    difficulty,
    format: "single-select",
    choices: options.map(([text], index) => ({ id: ids[index], text })),
    answer: ids[options.findIndex(([, why]) => why === null)],
    nearMiss: near,
    rationales: Object.fromEntries(
      options
        .map(([, why], index) => [ids[index], why])
        .filter(([, why]) => why !== null),
    ),
    ...(values
      ? {
          verification: {
            kind: "value",
            compute: values[0],
            choiceValues: letters(values[1]),
          },
        }
      : {}),
    ...rest,
  });
  const typed = (id, skill, difficulty, { compute, ...rest }) => ({
    schemaVersion: 1,
    id: `${prefix}-${id}`,
    skillId: `math-${skill}`,
    difficulty,
    format: "grid-in",
    verification: { kind: "value", compute },
    ...rest,
  });
  return { choice, typed };
}
