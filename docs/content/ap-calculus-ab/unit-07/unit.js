// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcab-7",
  courseId: "calcab",
  number: 7,
  title: "Differential Equations",
  period: "AP Exam weighting 5–10%",
  status: "ready",
  description:
    "Turn a sentence about a rate into an equation, see its solutions in a slope field, and find the one function that fits.",
  quizzes: [
    {
      id: "calcab-7-practice",
      courseId: "calcab",
      unitId: "calcab-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [4]),
        mix("7.2", [4]),
        mix("7.3", [4]),
        mix("7.4", [4]),
        mix("7.6", [4]),
        mix("7.7", [4]),
        mix("7.8", [4]),
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.4", [6]),
        mix("7.6", [6]),
        mix("7.7", [6]),
        mix("7.8", [6]),
        mix("7.1", [8]),
        mix("7.2", [8]),
        mix("7.3", [8]),
        mix("7.4", [8]),
        mix("7.6", [8]),
        mix("7.7", [8]),
        mix("7.8", [8]),
      ],
    },
  ],
};
