// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-6",
  courseId: "apes",
  number: 6,
  title: "Energy Resources and Consumption",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Compare energy sources by how they operate, their environmental costs, and the calculations used to evaluate them.",
  quizzes: [
    {
      id: "apes-6-practice",
      courseId: "apes",
      unitId: "apes-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.4", [6]),
        mix("6.5", [6]),
        mix("6.6", [6]),
        mix("6.7", [6]),
        mix("6.8", [6]),
        mix("6.9", [6]),
        mix("6.10", [6]),
        mix("6.11", [6]),
        mix("6.12", [6]),
        mix("6.13", [6]),
        mix("6.1", [4]),
        mix("6.3", [4]),
        mix("6.5", [4]),
        mix("6.7", [4]),
        mix("6.9", [4]),
        mix("6.11", [4]),
        mix("6.13", [4]),
      ],
    },
  ],
};
