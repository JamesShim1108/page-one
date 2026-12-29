// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-4",
  courseId: "calcab",
  number: 4,
  title: "Contextual Applications of Differentiation",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Put derivatives to work: moving particles, filling tanks, sliding ladders, quick estimates, and limits that substitution cannot settle.",
  quizzes: [
    {
      id: "calcab-4-practice",
      courseId: "calcab",
      unitId: "calcab-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.4", [5]),
        mix("4.2", [4]),
        mix("4.7", [5]),
        mix("4.3", [6]),
        mix("4.5", [4]),
        mix("4.6", [6]),
        mix("4.2", [6]),
        mix("4.7", [7]),
        mix("4.1", [8]),
        mix("4.4", [8]),
        mix("4.3", [8]),
        mix("4.6", [8]),
        mix("4.5", [6]),
        mix("4.2", [7]),
        mix("4.5", [7]),
      ],
    },
  ],
};
