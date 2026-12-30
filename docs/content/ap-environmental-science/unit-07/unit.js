// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-7",
  courseId: "apes",
  number: 7,
  title: "Atmospheric Pollution",
  period: "AP Exam weighting 7–10%",
  status: "ready",
  description:
    "Trace the sources of air pollutants, their reactions in the atmosphere, and the methods used to reduce them.",
  quizzes: [
    {
      id: "apes-7-practice",
      courseId: "apes",
      unitId: "apes-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [4]),
        mix("7.2", [4]),
        mix("7.3", [4]),
        mix("7.4", [4]),
        mix("7.5", [4]),
        mix("7.6", [4]),
        mix("7.7", [4]),
        mix("7.8", [4]),
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.4", [6]),
        mix("7.5", [6]),
        mix("7.6", [6]),
        mix("7.7", [6]),
        mix("7.8", [6]),
        mix("7.1", [7]),
        mix("7.2", [7]),
        mix("7.3", [7]),
        mix("7.4", [7]),
        mix("7.5", [7]),
        mix("7.6", [7]),
        mix("7.7", [7]),
        mix("7.8", [7]),
      ],
    },
  ],
};
