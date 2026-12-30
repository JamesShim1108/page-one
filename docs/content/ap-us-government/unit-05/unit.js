// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "gov-5",
  courseId: "gov",
  number: 5,
  title: "Political Participation",
  period: "AP Exam weighting 20–27%",
  status: "ready",
  description:
    "Examine voter participation, political parties, interest groups, and the influence of money and media on elections.",
  quizzes: [
    {
      id: "gov-5-practice",
      courseId: "gov",
      unitId: "gov-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.6", [3]),
        mix("5.1", [2]),
        mix("5.8", [2]),
        mix("5.2", [4]),
        mix("5.11", [3]),
        mix("5.5", [4]),
        mix("5.9", [2]),
        mix("5.3", [5]),
        mix("5.12", [4]),
        mix("5.4", [4]),
        mix("5.8", [5]),
        mix("5.6", [7]),
        mix("5.7", [5]),
        mix("5.10", [4]),
        mix("5.13", [3]),
        mix("5.9", [7]),
        mix("5.11", [4]),
        mix("5.1", [6]),
        mix("5.2", [8]),
        mix("5.5", [7]),
      ],
    },
  ],
};
