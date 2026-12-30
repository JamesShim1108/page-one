// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-4",
  courseId: "apes",
  number: 4,
  title: "Earth Systems and Resources",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Examine plate tectonics, soil, the atmosphere, and watersheds, and explain global patterns of climate and precipitation.",
  quizzes: [
    {
      id: "apes-4-practice",
      courseId: "apes",
      unitId: "apes-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.5", [5]),
        mix("4.2", [4]),
        mix("4.1", [5]),
        mix("4.8", [4]),
        mix("4.3", [4]),
        mix("4.7", [4]),
        mix("4.4", [4]),
        mix("4.6", [4]),
        mix("4.9", [4]),
        mix("4.5", [7]),
        mix("4.3", [6]),
        mix("4.1", [6]),
        mix("4.7", [7]),
        mix("4.8", [8]),
        mix("4.6", [5]),
        mix("4.2", [8]),
        mix("4.9", [6]),
        mix("4.4", [8]),
      ],
    },
  ],
};
