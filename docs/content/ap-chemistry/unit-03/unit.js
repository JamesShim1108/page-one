// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-3",
  courseId: "chem",
  number: 3,
  title: "Properties of Substances and Mixtures",
  period: "AP Exam weighting 18–22%",
  status: "ready",
  description:
    "Explain boiling points, gas behavior, solutions, and color through intermolecular forces, particle motion, and the absorption of light.",
  quizzes: [
    {
      id: "chem-3-practice",
      courseId: "chem",
      unitId: "chem-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [6]),
        mix("3.4", [4]),
        mix("3.9", [4]),
        mix("3.2", [4]),
        mix("3.13", [4]),
        mix("3.5", [7]),
        mix("3.7", [4]),
        mix("3.3", [6]),
        mix("3.10", [5]),
        mix("3.6", [4]),
        mix("3.12", [5]),
        mix("3.8", [4]),
        mix("3.1", [7]),
        mix("3.4", [7]),
        mix("3.11", [6]),
        mix("3.9", [6]),
        mix("3.5", [4]),
        mix("3.13", [7]),
        mix("3.2", [7]),
        mix("3.7", [8]),
      ],
    },
  ],
};
