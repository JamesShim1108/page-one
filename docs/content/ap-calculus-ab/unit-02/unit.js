// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-2",
  courseId: "calcab",
  number: 2,
  title: "Differentiation: Definition and Fundamental Properties",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Define the derivative as a limit, see it as a slope, and learn the rules that let you find it quickly.",
  quizzes: [
    {
      id: "calcab-2-practice",
      courseId: "calcab",
      unitId: "calcab-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.6", [4]),
        mix("2.1", [6]),
        mix("2.8", [6]),
        mix("2.4", [5]),
        mix("2.7", [6]),
        mix("2.3", [7]),
        mix("2.9", [7]),
        mix("2.2", [8]),
        mix("2.5", [6]),
        mix("2.10", [8]),
        mix("2.4", [8]),
        mix("2.8", [7]),
        mix("2.3", [5]),
        mix("2.7", [8]),
        mix("2.9", [6]),
        mix("2.6", [6]),
        mix("2.5", [8]),
        mix("2.2", [4]),
      ],
    },
  ],
};
