// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "gov-4",
  courseId: "gov",
  number: 4,
  title: "American Political Ideologies and Beliefs",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Examine the sources of political beliefs, the measurement of public opinion, and the influence of ideology on policy.",
  quizzes: [
    {
      id: "gov-4-practice",
      courseId: "gov",
      unitId: "gov-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [5]),
        mix("4.5", [3]),
        mix("4.3", [3]),
        mix("4.7", [3]),
        mix("4.9", [3]),
        mix("4.2", [5]),
        mix("4.6", [2]),
        mix("4.8", [3]),
        mix("4.10", [3]),
        mix("4.4", [3]),
        mix("4.5", [5]),
        mix("4.9", [4]),
        mix("4.1", [4]),
        mix("4.7", [5]),
        mix("4.6", [5]),
        mix("4.3", [5]),
        mix("4.10", [6]),
        mix("4.9", [7]),
        mix("4.2", [8]),
        mix("4.6", [8]),
      ],
    },
  ],
};
