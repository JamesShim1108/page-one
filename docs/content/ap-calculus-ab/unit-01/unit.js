// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-1",
  courseId: "calcab",
  number: 1,
  title: "Limits and Continuity",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Use limits to analyze instantaneous change, discontinuities, and end behavior, and apply continuity to prove that solutions exist.",
  quizzes: [
    {
      id: "calcab-1-practice",
      courseId: "calcab",
      unitId: "calcab-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.6", [4]),
        mix("1.3", [7]),
        mix("1.11", [4]),
        mix("1.1", [6]),
        mix("1.15", [4]),
        mix("1.8", [5]),
        mix("1.13", [7]),
        mix("1.5", [8]),
        mix("1.16", [4]),
        mix("1.10", [7]),
        mix("1.14", [3]),
        mix("1.7", [5]),
        mix("1.4", [7]),
        mix("1.12", [8]),
        mix("1.9", [4]),
        mix("1.2", [8]),
        mix("1.16", [7]),
        mix("1.15", [7]),
      ],
    },
  ],
};
