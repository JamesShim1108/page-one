// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-3",
  courseId: "apes",
  number: 3,
  title: "Populations",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Learn why some species crash and others hold steady, and use births, deaths, and age groups to predict the future of human populations.",
  quizzes: [
    {
      id: "apes-3-practice",
      courseId: "apes",
      unitId: "apes-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.2", [4]),
        mix("3.8", [4]),
        mix("3.4", [4]),
        mix("3.6", [5]),
        mix("3.1", [4]),
        mix("3.9", [4]),
        mix("3.3", [4]),
        mix("3.7", [5]),
        mix("3.5", [4]),
        mix("3.8", [5]),
        mix("3.2", [7]),
        mix("3.6", [6]),
        mix("3.4", [7]),
        mix("3.9", [6]),
        mix("3.3", [6]),
        mix("3.1", [8]),
        mix("3.5", [7]),
        mix("3.7", [8]),
      ],
    },
  ],
};
