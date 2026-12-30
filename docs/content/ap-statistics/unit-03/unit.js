// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "stats-3",
  courseId: "stats",
  number: 3,
  title: "Inference for Categorical Data: Proportions",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Draw conclusions about populations from samples through confidence intervals, significance tests, analysis of errors, and chi-square procedures.",
  quizzes: [
    {
      id: "stats-3-practice",
      courseId: "stats",
      unitId: "stats-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.3", [4]),
        mix("3.5", [4]),
        mix("3.2", [5]),
        mix("3.6", [5]),
        mix("3.4", [4]),
        mix("3.8", [4]),
        mix("3.7", [5]),
        mix("3.10", [4]),
        mix("3.14", [4]),
        mix("3.9", [4]),
        mix("3.12", [4]),
        mix("3.11", [4]),
        mix("3.15", [5]),
        mix("3.13", [6]),
        mix("3.4", [5]),
        mix("3.6", [6]),
        mix("3.8", [6]),
        mix("3.3", [7]),
        mix("3.14", [7]),
        mix("3.7", [8]),
        mix("3.13", [7]),
      ],
    },
  ],
};
