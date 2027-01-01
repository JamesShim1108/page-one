// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "gov-3",
  courseId: "gov",
  number: 3,
  title: "Civil Liberties and Civil Rights",
  period: "AP Exam weighting 13–18%",
  status: "ready",
  description:
    "Examine the protections that limit government, the guarantee of equal protection, and the cases that defined both.",
  quizzes: [
    {
      id: "gov-3-practice",
      courseId: "gov",
      unitId: "gov-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.4", [5]),
        mix("3.9", [6]),
        mix("3.2", [4]),
        mix("3.7", [4]),
        mix("3.12", [4]),
        mix("3.3", [6]),
        mix("3.8", [5]),
        mix("3.5", [6]),
        mix("3.13", [5]),
        mix("3.10", [6]),
        mix("3.6", [6]),
        mix("3.11", [5]),
        mix("3.2", [7]),
        mix("3.9", [8]),
        mix("3.7", [7]),
        mix("3.4", [7]),
        mix("3.12", [8]),
        mix("3.13", [7]),
        mix("3.3", [7]),
      ],
    },
  ],
};
