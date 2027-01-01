// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "micro-3",
  courseId: "micro",
  number: 3,
  title: "Production, Cost, and the Perfect Competition Model",
  period: "AP Exam weighting 22–25%",
  status: "ready",
  description:
    "Analyze a firm’s production, costs, and profit-maximizing decisions in a perfectly competitive market.",
  quizzes: [
    {
      id: "micro-3-practice",
      courseId: "micro",
      unitId: "micro-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.2", [4]),
        mix("3.3", [4]),
        mix("3.4", [4]),
        mix("3.5", [4]),
        mix("3.6", [4]),
        mix("3.7", [4]),
        mix("3.1", [6]),
        mix("3.2", [6]),
        mix("3.3", [6]),
        mix("3.4", [6]),
        mix("3.5", [6]),
        mix("3.6", [6]),
        mix("3.7", [6]),
        mix("3.1", [7]),
        mix("3.2", [7]),
        mix("3.3", [7]),
        mix("3.4", [7]),
        mix("3.5", [7]),
        mix("3.6", [7]),
        mix("3.7", [7]),
      ],
    },
  ],
};
