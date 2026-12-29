// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "micro-5",
  courseId: "micro",
  number: 5,
  title: "Factor Markets",
  period: "AP Exam weighting 10–13%",
  status: "ready",
  description: "Turn the market around: firms buy, people sell, and a wage is a price.",
  quizzes: [
    {
      id: "micro-5-practice",
      courseId: "micro",
      unitId: "micro-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.1", [7]),
        mix("5.2", [7]),
        mix("5.3", [7]),
        mix("5.4", [7]),
        mix("5.1", [8]),
        mix("5.2", [8]),
        mix("5.3", [8]),
        mix("5.4", [8]),
      ],
    },
  ],
};
