// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "psych-3",
  courseId: "psych",
  number: 3,
  title: "Development and Learning",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "Follow people from before birth to old age, and find out how signals, consequences, and models teach us what to do.",
  quizzes: [
    {
      id: "psych-3-practice",
      courseId: "psych",
      unitId: "psych-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.7", [4]),
        mix("3.4", [5]),
        mix("3.8", [5]),
        mix("3.1", [5]),
        mix("3.6", [6]),
        mix("3.9", [4]),
        mix("3.2", [6]),
        mix("3.7", [7]),
        mix("3.5", [5]),
        mix("3.8", [9]),
        mix("3.3", [6]),
        mix("3.6", [4]),
        mix("3.4", [9]),
        mix("3.9", [8]),
        mix("3.5", [9]),
        mix("3.7", [9]),
        mix("3.1", [6]),
        mix("3.8", [6]),
        mix("3.6", [9]),
        mix("3.2", [9]),
      ],
    },
  ],
};
