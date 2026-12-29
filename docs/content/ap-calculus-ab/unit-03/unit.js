// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-3",
  courseId: "calcab",
  number: 3,
  title: "Differentiation: Composite, Implicit, and Inverse Functions",
  period: "AP Exam weighting 5–10%",
  status: "ready",
  description:
    "Differentiate functions inside functions, curves that are not solved for y, and inverses, and learn to choose the right rule.",
  quizzes: [
    {
      id: "calcab-3-practice",
      courseId: "calcab",
      unitId: "calcab-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.5", [3]),
        mix("3.1", [8]),
        mix("3.3", [3]),
        mix("3.2", [6]),
        mix("3.4", [6]),
        mix("3.6", [3]),
        mix("3.1", [3]),
        mix("3.5", [7]),
        mix("3.2", [8]),
        mix("3.3", [7]),
        mix("3.6", [7]),
        mix("3.4", [4]),
        mix("3.1", [7]),
        mix("3.2", [4]),
        mix("3.5", [5]),
        mix("3.3", [8]),
      ],
    },
  ],
};
