// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-8",
  courseId: "calcab",
  number: 8,
  title: "Applications of Integration",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Use one idea, adding up thin slices, to find averages, distances, areas, and the volumes of solids.",
  quizzes: [
    {
      id: "calcab-8-practice",
      courseId: "calcab",
      unitId: "calcab-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [4]),
        mix("8.4", [4]),
        mix("8.2", [4]),
        mix("8.7", [4]),
        mix("8.3", [4]),
        mix("8.9", [4]),
        mix("8.5", [4]),
        mix("8.11", [4]),
        mix("8.6", [4]),
        mix("8.8", [4]),
        mix("8.10", [4]),
        mix("8.12", [4]),
        mix("8.2", [8]),
        mix("8.4", [6]),
        mix("8.9", [6]),
        mix("8.11", [6]),
        mix("8.3", [5]),
        mix("8.7", [7]),
        mix("8.12", [7]),
        mix("8.1", [7]),
      ],
    },
  ],
};
