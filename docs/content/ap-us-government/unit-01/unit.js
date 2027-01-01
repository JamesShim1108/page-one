// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "gov-1",
  courseId: "gov",
  number: 1,
  title: "Foundations of American Democracy",
  period: "AP Exam weighting 15–22%",
  status: "ready",
  description:
    "Examine the ideals, compromises, and debates behind the Constitution, and the division of power between the national government and the states.",
  quizzes: [
    {
      id: "gov-1-practice",
      courseId: "gov",
      unitId: "gov-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.6", [4]),
        mix("1.3", [4]),
        mix("1.7", [4]),
        mix("1.1", [7]),
        mix("1.8", [6]),
        mix("1.5", [6]),
        mix("1.2", [7]),
        mix("1.4", [4]),
        mix("1.9", [5]),
        mix("1.7", [7]),
        mix("1.3", [7]),
        mix("1.6", [6]),
        mix("1.8", [7]),
        mix("1.1", [5]),
        mix("1.5", [4]),
        mix("1.7", [5]),
        mix("1.2", [6]),
        mix("1.9", [8]),
      ],
    },
  ],
};
