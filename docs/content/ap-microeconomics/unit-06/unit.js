// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "micro-6",
  courseId: "micro",
  number: 6,
  title: "Market Failure and the Role of Government",
  period: "AP Exam weighting 8–13%",
  status: "ready",
  description:
    "Identify when markets produce inefficient quantities, and evaluate the policies that can correct them.",
  quizzes: [
    {
      id: "micro-6-practice",
      courseId: "micro",
      unitId: "micro-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [4]),
        mix("6.2", [4]),
        mix("6.3", [4]),
        mix("6.4", [4]),
        mix("6.5", [4]),
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.4", [6]),
        mix("6.5", [6]),
        mix("6.1", [7]),
        mix("6.2", [7]),
        mix("6.3", [7]),
        mix("6.4", [7]),
        mix("6.5", [7]),
        mix("6.1", [8]),
        mix("6.2", [8]),
        mix("6.3", [8]),
        mix("6.4", [8]),
        mix("6.5", [8]),
      ],
    },
  ],
};
