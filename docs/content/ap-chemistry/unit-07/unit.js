// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-7",
  courseId: "chem",
  number: 7,
  title: "Equilibrium",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Examine how reactions reach equilibrium, calculate equilibrium constants, and predict the response of a system to a disturbance.",
  quizzes: [
    {
      id: "chem-7-practice",
      courseId: "chem",
      unitId: "chem-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.4", [6]),
        mix("7.5", [6]),
        mix("7.6", [6]),
        mix("7.7", [6]),
        mix("7.8", [6]),
        mix("7.9", [6]),
        mix("7.10", [6]),
        mix("7.11", [6]),
        mix("7.12", [6]),
        mix("7.1", [4]),
        mix("7.3", [4]),
        mix("7.5", [4]),
        mix("7.7", [4]),
        mix("7.9", [4]),
        mix("7.11", [4]),
      ],
    },
  ],
};
