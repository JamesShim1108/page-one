// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-9",
  courseId: "chem",
  number: 9,
  title: "Thermodynamics and Electrochemistry",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Determine whether reactions are thermodynamically favored, relate free energy to K, and analyze galvanic and electrolytic cells.",
  quizzes: [
    {
      id: "chem-9-practice",
      courseId: "chem",
      unitId: "chem-9",
      title: "Unit 9 mixed practice",
      quizType: "unit",
      selections: [
        mix("9.1", [6]),
        mix("9.2", [6]),
        mix("9.3", [6]),
        mix("9.4", [6]),
        mix("9.5", [6]),
        mix("9.6", [6]),
        mix("9.7", [6]),
        mix("9.8", [6]),
        mix("9.9", [6]),
        mix("9.10", [6]),
        mix("9.11", [6]),
        mix("9.1", [7]),
        mix("9.2", [7]),
        mix("9.3", [7]),
        mix("9.4", [7]),
        mix("9.5", [7]),
        mix("9.6", [7]),
        mix("9.7", [7]),
        mix("9.8", [7]),
        mix("9.9", [7]),
        mix("9.10", [7]),
        mix("9.11", [7]),
      ],
    },
  ],
};
