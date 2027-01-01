// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "stats-5",
  courseId: "stats",
  number: 5,
  title: "Regression Analysis",
  period: "AP Exam weighting 10–20%",
  status: "ready",
  description:
    "Analyze relationships between two quantitative variables through scatterplots, correlation, and least-squares regression.",
  quizzes: [
    {
      id: "stats-5-practice",
      courseId: "stats",
      unitId: "stats-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.5", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.5", [6]),
        mix("5.1", [7]),
        mix("5.2", [7]),
        mix("5.3", [7]),
        mix("5.4", [7]),
        mix("5.5", [7]),
        mix("5.1", [8]),
        mix("5.2", [8]),
        mix("5.3", [8]),
        mix("5.4", [8]),
        mix("5.5", [8]),
      ],
    },
  ],
};
