// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-2",
  courseId: "bio",
  number: 2,
  title: "Cells",
  period: "AP Exam weighting 10–13%",
  status: "ready",
  description:
    "What is inside a cell, why cells are small, and how a membrane decides what comes in and what stays out.",
  quizzes: [
    {
      id: "bio-2-practice",
      courseId: "bio",
      unitId: "bio-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.7", [4]),
        mix("2.2", [4]),
        mix("2.5", [4]),
        mix("2.1", [4]),
        mix("2.3", [4]),
        mix("2.6", [4]),
        mix("2.4", [5]),
        mix("2.9", [6]),
        mix("2.8", [6]),
        mix("2.10", [5]),
        mix("2.2", [6]),
        mix("2.7", [6]),
        mix("2.3", [7]),
        mix("2.1", [7]),
        mix("2.6", [7]),
        mix("2.10", [8]),
        mix("2.7", [8]),
        mix("2.8", [8]),
      ],
    },
  ],
};
