// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "psych-2",
  courseId: "psych",
  number: 2,
  title: "Cognition",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Find out how people perceive, think, remember, and forget, and use what you learn to study better.",
  quizzes: [
    {
      id: "psych-2-practice",
      courseId: "psych",
      unitId: "psych-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.7", [5]),
        mix("2.2", [9]),
        mix("2.4", [6]),
        mix("2.1", [6]),
        mix("2.6", [5]),
        mix("2.3", [10]),
        mix("2.8", [6]),
        mix("2.5", [8]),
        mix("2.7", [7]),
        mix("2.1", [9]),
        mix("2.4", [10]),
        mix("2.2", [6]),
        mix("2.6", [10]),
        mix("2.3", [7]),
        mix("2.8", [9]),
        mix("2.5", [9]),
        mix("2.4", [7]),
        mix("2.2", [5]),
      ],
    },
  ],
};
