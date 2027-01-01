// Unit metadata and the unit practice quiz. Topic order comes from each lesson.

const pick = (topic, numbers) => ({
  topicId: `psych-1-${topic}`,
  questionIds: numbers.map(
    (number) => `psych-1-${topic}-q${String(number).padStart(2, "0")}`,
  ),
});

export const unit = {
  schemaVersion: 1,
  id: "psych-1",
  courseId: "psych",
  number: 1,
  title: "Biological Bases of Behavior",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Examine how heredity, neurons, the brain, sleep, and sensation influence behavior and mental processes.",
  quizzes: [
    {
      id: "psych-1-practice",
      courseId: "psych",
      unitId: "psych-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        pick(3, [6, 9]),
        pick(1, [5, 8]),
        pick(6, [5, 9]),
        pick(4, [6, 8, 10]),
        pick(2, [6, 9]),
        pick(5, [7, 9]),
        pick(3, [10]),
        pick(6, [10, 7]),
        pick(1, [9]),
      ],
    },
  ],
};
