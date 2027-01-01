// The PSAT/SAT lessons in the form that the book reads. The build uses these too, so the
// size of the book and the names of its questions always match the page. No DOM here.

// The reading of a lesson in one list. The title of each part becomes a heading.
export const readingOf = (lesson) =>
  lesson.parts.flatMap((part) => [
    { type: "heading", title: part.title },
    ...part.blocks,
  ]);

// A lesson on test-taking strategy has no practice items, so the book asks the check at the
// end of each part.
export function checkQuestions(lesson) {
  const reading = lesson.parts
    .flatMap((part) => part.blocks)
    .find((block) => block.type === "reading");
  return lesson.parts.map(({ check }, index) => ({
    id: `${lesson.id}-c${index + 1}`,
    topicId: "strategy",
    concept: lesson.id,
    prompt: check.prompt,
    choices: check.options.map((option) => option.text),
    correctAnswer: check.options.findIndex((option) => option.why === null),
    choiceExplanations: check.options.map((option) => option.why ?? check.explanation),
    explanation: check.explanation,
    ...(check.needsReading ? { reading } : {}),
  }));
}
