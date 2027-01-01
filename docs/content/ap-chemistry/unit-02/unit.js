// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-2",
  courseId: "chem",
  number: 2,
  title: "Compound Structure and Properties",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Examine chemical bonding, model molecules and solids, and use molecular geometry to explain the properties of substances.",
  quizzes: [
    {
      id: "chem-2-practice",
      courseId: "chem",
      unitId: "chem-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.2", [4]),
        mix("2.5", [3]),
        mix("2.7", [4]),
        mix("2.1", [5]),
        mix("2.6", [6]),
        mix("2.3", [8]),
        mix("2.4", [4]),
        mix("2.7", [6]),
        mix("2.2", [6]),
        mix("2.5", [7]),
        mix("2.3", [6]),
        mix("2.6", [3]),
        mix("2.1", [7]),
        mix("2.4", [7]),
        mix("2.7", [8]),
        mix("2.5", [8]),
      ],
    },
  ],
};
