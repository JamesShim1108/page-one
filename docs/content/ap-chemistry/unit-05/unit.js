// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-5",
  courseId: "chem",
  number: 5,
  title: "Kinetics",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Measure reaction rates, determine rate laws from data, and explain rates through collisions, activation energy, and mechanisms.",
  quizzes: [
    {
      id: "chem-5-practice",
      courseId: "chem",
      unitId: "chem-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.5", [6]),
        mix("5.6", [6]),
        mix("5.7", [6]),
        mix("5.8", [6]),
        mix("5.9", [6]),
        mix("5.10", [6]),
        mix("5.11", [6]),
        mix("5.1", [7]),
        mix("5.2", [7]),
        mix("5.3", [7]),
        mix("5.4", [7]),
        mix("5.5", [7]),
        mix("5.6", [7]),
        mix("5.7", [7]),
        mix("5.8", [7]),
        mix("5.9", [7]),
        mix("5.10", [7]),
        mix("5.11", [7]),
      ],
    },
  ],
};
