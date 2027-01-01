// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "hug-2",
  courseId: "hug",
  number: 2,
  title: "Population and Migration Patterns and Processes",
  period: "AP Exam weighting 12–17%",
  status: "ready",
  description:
    "Examine population distribution, growth, aging, and migration through population pyramids, demographic rates, and models.",
  quizzes: [
    {
      id: "hug-2-practice",
      courseId: "hug",
      unitId: "hug-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.5", [4]),
        mix("2.1", [5]),
        mix("2.11", [4]),
        mix("2.4", [5]),
        mix("2.3", [4]),
        mix("2.12", [4]),
        mix("2.6", [4]),
        mix("2.9", [5]),
        mix("2.8", [4]),
        mix("2.10", [5]),
        mix("2.2", [4]),
        mix("2.7", [5]),
        mix("2.5", [7]),
        mix("2.1", [8]),
        mix("2.4", [8]),
        mix("2.12", [7]),
        mix("2.3", [7]),
        mix("2.11", [8]),
      ],
    },
  ],
};
