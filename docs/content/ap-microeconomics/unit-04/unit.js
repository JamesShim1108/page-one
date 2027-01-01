// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "micro-4",
  courseId: "micro",
  number: 4,
  title: "Imperfect Competition",
  period: "AP Exam weighting 15–22%",
  status: "ready",
  description:
    "Analyze firms with market power, including monopoly, monopolistic competition, and oligopoly.",
  quizzes: [
    {
      id: "micro-4-practice",
      courseId: "micro",
      unitId: "micro-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.2", [4]),
        mix("4.3", [4]),
        mix("4.4", [4]),
        mix("4.5", [4]),
        mix("4.1", [6]),
        mix("4.2", [6]),
        mix("4.3", [6]),
        mix("4.4", [6]),
        mix("4.5", [6]),
        mix("4.1", [7]),
        mix("4.2", [7]),
        mix("4.3", [7]),
        mix("4.4", [7]),
        mix("4.5", [7]),
        mix("4.1", [8]),
        mix("4.2", [8]),
        mix("4.3", [8]),
        mix("4.4", [8]),
        mix("4.5", [8]),
      ],
    },
  ],
};
