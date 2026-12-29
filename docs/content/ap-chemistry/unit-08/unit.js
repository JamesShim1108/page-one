// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-8",
  courseId: "chem",
  number: 8,
  title: "Acids and Bases",
  period: "AP Exam weighting 11–15%",
  status: "ready",
  description:
    "Put a number on acidity, titrate, build buffers, and explain why one proton leaves easily and another does not.",
  quizzes: [
    {
      id: "chem-8-practice",
      courseId: "chem",
      unitId: "chem-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.4", [6]),
        mix("8.5", [6]),
        mix("8.6", [6]),
        mix("8.7", [6]),
        mix("8.8", [6]),
        mix("8.9", [6]),
        mix("8.10", [6]),
        mix("8.11", [6]),
        mix("8.1", [7]),
        mix("8.2", [7]),
        mix("8.3", [7]),
        mix("8.4", [7]),
        mix("8.5", [7]),
        mix("8.6", [7]),
        mix("8.7", [7]),
        mix("8.8", [7]),
        mix("8.9", [7]),
        mix("8.10", [7]),
        mix("8.11", [7]),
      ],
    },
  ],
};
