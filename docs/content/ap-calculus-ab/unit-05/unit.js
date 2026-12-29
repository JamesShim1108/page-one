// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-5",
  courseId: "calcab",
  number: 5,
  title: "Analytical Applications of Differentiation",
  period: "AP Exam weighting 15–20%",
  status: "ready",
  description:
    "Use derivatives to prove where a function peaks, dips, and bends, to sketch graphs, and to find the best possible value in a real problem.",
  quizzes: [
    {
      id: "calcab-5-practice",
      courseId: "calcab",
      unitId: "calcab-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [6]),
        mix("5.4", [5]),
        mix("5.6", [6]),
        mix("5.2", [4]),
        mix("5.10", [4]),
        mix("5.7", [5]),
        mix("5.3", [5]),
        mix("5.12", [4]),
        mix("5.5", [4]),
        mix("5.9", [6]),
        mix("5.8", [5]),
        mix("5.11", [5]),
        mix("5.4", [6]),
        mix("5.7", [8]),
        mix("5.1", [8]),
        mix("5.6", [8]),
        mix("5.12", [7]),
        mix("5.9", [8]),
      ],
    },
  ],
};
