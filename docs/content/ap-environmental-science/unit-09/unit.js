// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-9",
  courseId: "apes",
  number: 9,
  title: "Global Change",
  period: "AP Exam weighting 15–20%",
  status: "ready",
  description:
    "Explain changes that affect the entire planet, including ozone depletion, climate change, ocean acidification, and the loss of biodiversity.",
  quizzes: [
    {
      id: "apes-9-practice",
      courseId: "apes",
      unitId: "apes-9",
      title: "Unit 9 mixed practice",
      quizType: "unit",
      selections: [
        mix("9.1", [6]),
        mix("9.2", [6]),
        mix("9.3", [6]),
        mix("9.4", [6]),
        mix("9.5", [6]),
        mix("9.6", [6]),
        mix("9.7", [6]),
        mix("9.8", [6]),
        mix("9.9", [6]),
        mix("9.10", [6]),
        mix("9.1", [7]),
        mix("9.2", [7]),
        mix("9.3", [7]),
        mix("9.4", [7]),
        mix("9.5", [7]),
        mix("9.6", [7]),
        mix("9.7", [7]),
        mix("9.8", [7]),
        mix("9.9", [7]),
        mix("9.10", [7]),
      ],
    },
  ],
};
