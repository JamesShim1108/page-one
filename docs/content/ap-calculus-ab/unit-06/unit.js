// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-6",
  courseId: "calcab",
  number: 6,
  title: "Integration and Accumulation of Change",
  period: "AP Exam weighting 15–20%",
  status: "ready",
  description:
    "Interpret accumulation as a definite integral, connect integrals and derivatives through the Fundamental Theorem, and develop techniques for evaluating integrals exactly.",
  quizzes: [
    {
      id: "calcab-6-practice",
      courseId: "calcab",
      unitId: "calcab-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [5]),
        mix("6.9", [4]),
        mix("6.4", [4]),
        mix("6.2", [4]),
        mix("6.8", [4]),
        mix("6.6", [4]),
        mix("6.3", [4]),
        mix("6.10", [4]),
        mix("6.5", [3]),
        mix("6.7", [5]),
        mix("6.14", [5]),
        mix("6.2", [6]),
        mix("6.9", [8]),
        mix("6.5", [5]),
        mix("6.4", [7]),
        mix("6.14", [7]),
        mix("6.6", [7]),
        mix("6.10", [7]),
      ],
    },
  ],
};
