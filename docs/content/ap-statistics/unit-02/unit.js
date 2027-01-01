// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "stats-2",
  courseId: "stats",
  number: 2,
  title: "Probability, Random Variables, and Probability Distributions",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Examine associations between categorical variables, calculate probabilities, and study the distributions on which the rest of the course depends.",
  quizzes: [
    {
      id: "stats-2-practice",
      courseId: "stats",
      unitId: "stats-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.6", [4]),
        mix("2.10", [4]),
        mix("2.2", [4]),
        mix("2.11", [4]),
        mix("2.5", [4]),
        mix("2.8", [4]),
        mix("2.3", [4]),
        mix("2.12", [4]),
        mix("2.1", [6]),
        mix("2.7", [4]),
        mix("2.4", [5]),
        mix("2.9", [4]),
        mix("2.11", [5]),
        mix("2.6", [6]),
        mix("2.7", [6]),
        mix("2.10", [6]),
        mix("2.12", [6]),
        mix("2.5", [7]),
        mix("2.2", [7]),
        mix("2.9", [8]),
        mix("2.7", [7]),
        mix("2.12", [8]),
      ],
    },
  ],
};
