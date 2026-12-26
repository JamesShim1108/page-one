// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "macro-2",
  courseId: "macro",
  number: 2,
  title: "Economic Indicators and the Business Cycle",
  period: "AP Exam weighting 12–17%",
  status: "ready",
  description:
    "Measure a whole economy: what it makes, who has work, how fast prices rise, and where it stands in the cycle.",
  quizzes: [
    {
      id: "macro-2-practice",
      courseId: "macro",
      unitId: "macro-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.1", [4]),
        mix("2.2", [4]),
        mix("2.3", [4]),
        mix("2.4", [4]),
        mix("2.5", [4]),
        mix("2.6", [4]),
        mix("2.7", [4]),
        mix("2.1", [6]),
        mix("2.2", [6]),
        mix("2.3", [6]),
        mix("2.4", [6]),
        mix("2.5", [6]),
        mix("2.6", [6]),
        mix("2.7", [6]),
        mix("2.1", [7]),
        mix("2.2", [7]),
        mix("2.3", [7]),
        mix("2.4", [7]),
        mix("2.5", [7]),
        mix("2.6", [7]),
        mix("2.7", [7]),
      ],
    },
  ],
};
