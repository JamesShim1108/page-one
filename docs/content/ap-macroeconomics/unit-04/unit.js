// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "macro-4",
  courseId: "macro",
  number: 4,
  title: "Financial Sector",
  period: "AP Exam weighting 18–23%",
  status: "ready",
  description:
    "Banks, bonds, and interest rates: how money is made and how a central bank steers the economy.",
  quizzes: [
    {
      id: "macro-4-practice",
      courseId: "macro",
      unitId: "macro-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.2", [4]),
        mix("4.3", [4]),
        mix("4.4", [4]),
        mix("4.5", [4]),
        mix("4.6", [4]),
        mix("4.7", [4]),
        mix("4.1", [6]),
        mix("4.2", [6]),
        mix("4.3", [6]),
        mix("4.4", [6]),
        mix("4.5", [6]),
        mix("4.6", [6]),
        mix("4.7", [6]),
        mix("4.1", [7]),
        mix("4.2", [7]),
        mix("4.3", [7]),
        mix("4.4", [7]),
        mix("4.5", [7]),
        mix("4.6", [7]),
        mix("4.7", [7]),
      ],
    },
  ],
};
