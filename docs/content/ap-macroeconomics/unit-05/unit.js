// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "macro-5",
  courseId: "macro",
  number: 5,
  title: "Long-Run Consequences of Stabilization Policies",
  period: "AP Exam weighting 20–30%",
  status: "ready",
  description:
    "Policies that work today have effects tomorrow: on inflation, on debt, on investment, and on growth.",
  quizzes: [
    {
      id: "macro-5-practice",
      courseId: "macro",
      unitId: "macro-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.5", [4]),
        mix("5.6", [4]),
        mix("5.7", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.5", [6]),
        mix("5.6", [6]),
        mix("5.7", [6]),
        mix("5.1", [7]),
        mix("5.2", [7]),
        mix("5.3", [7]),
        mix("5.4", [7]),
        mix("5.5", [7]),
        mix("5.6", [7]),
        mix("5.7", [7]),
      ],
    },
  ],
};
