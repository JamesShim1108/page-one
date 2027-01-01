// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "gov-2",
  courseId: "gov",
  number: 2,
  title: "Interactions Among Branches of Government",
  period: "AP Exam weighting 25–36%",
  status: "ready",
  description:
    "Examine the powers of Congress, the president, the courts, and the bureaucracy, and the checks on each.",
  quizzes: [
    {
      id: "gov-2-practice",
      courseId: "gov",
      unitId: "gov-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.4", [5]),
        mix("2.11", [4]),
        mix("2.2", [5]),
        mix("2.8", [6]),
        mix("2.3", [5]),
        mix("2.12", [5]),
        mix("2.1", [7]),
        mix("2.6", [4]),
        mix("2.14", [4]),
        mix("2.9", [7]),
        mix("2.5", [4]),
        mix("2.7", [4]),
        mix("2.13", [6]),
        mix("2.10", [7]),
        mix("2.15", [6]),
        mix("2.11", [7]),
        mix("2.4", [7]),
        mix("2.2", [8]),
        mix("2.12", [6]),
        mix("2.15", [8]),
      ],
    },
  ],
};
