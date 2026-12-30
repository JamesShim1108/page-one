// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-4",
  courseId: "chem",
  number: 4,
  title: "Chemical Reactions",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Represent chemical reactions with balanced equations, and use stoichiometry to calculate the amounts of reactants and products.",
  quizzes: [
    {
      id: "chem-4-practice",
      courseId: "chem",
      unitId: "chem-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.2", [4]),
        mix("4.5", [4]),
        mix("4.7", [4]),
        mix("4.4", [4]),
        mix("4.3", [5]),
        mix("4.6", [4]),
        mix("4.8", [4]),
        mix("4.1", [6]),
        mix("4.9", [5]),
        mix("4.5", [5]),
        mix("4.2", [6]),
        mix("4.7", [5]),
        mix("4.3", [8]),
        mix("4.8", [8]),
        mix("4.6", [8]),
        mix("4.5", [6]),
        mix("4.4", [8]),
        mix("4.9", [8]),
      ],
    },
  ],
};
