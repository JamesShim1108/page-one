// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-8",
  courseId: "apes",
  number: 8,
  title: "Aquatic and Terrestrial Pollution",
  period: "AP Exam weighting 7–10%",
  status: "ready",
  description:
    "Trace pollutants through water, soil, food chains, and human populations, and interpret dose-response curves.",
  quizzes: [
    {
      id: "apes-8-practice",
      courseId: "apes",
      unitId: "apes-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.4", [6]),
        mix("8.5", [6]),
        mix("8.6", [6]),
        mix("8.7", [6]),
        mix("8.8", [6]),
        mix("8.9", [6]),
        mix("8.10", [6]),
        mix("8.11", [6]),
        mix("8.12", [6]),
        mix("8.13", [6]),
        mix("8.14", [6]),
        mix("8.15", [6]),
        mix("8.1", [4]),
        mix("8.3", [4]),
        mix("8.5", [4]),
        mix("8.7", [4]),
        mix("8.9", [4]),
        mix("8.11", [4]),
        mix("8.13", [4]),
        mix("8.15", [4]),
      ],
    },
  ],
};
