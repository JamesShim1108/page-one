// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "psych-5",
  courseId: "psych",
  number: 5,
  title: "Mental and Physical Health",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Examine the effects of stress, the foundations of well-being, the classification of disorders, and evidence-based treatments.",
  quizzes: [
    {
      id: "psych-5-practice",
      courseId: "psych",
      unitId: "psych-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.4", [6]),
        mix("5.1", [5]),
        mix("5.5", [4]),
        mix("5.3", [4]),
        mix("5.4", [8]),
        mix("5.2", [5]),
        mix("5.5", [5]),
        mix("5.3", [6]),
        mix("5.4", [4]),
        mix("5.1", [6]),
        mix("5.5", [6]),
        mix("5.4", [9]),
        mix("5.3", [5]),
        mix("5.2", [9]),
        mix("5.5", [8]),
        mix("5.4", [12]),
        mix("5.1", [9]),
        mix("5.3", [9]),
        mix("5.4", [13]),
        mix("5.5", [12]),
      ],
    },
  ],
};
