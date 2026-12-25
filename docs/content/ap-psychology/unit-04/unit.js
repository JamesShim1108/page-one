// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "psych-4",
  courseId: "psych",
  number: 4,
  title: "Social Psychology and Personality",
  period: "AP Exam weighting 15–25%",
  status: "ready",
  description:
    "See how other people change what we think and do, what makes each person different, and what drives and moves us.",
  quizzes: [
    {
      id: "psych-4-practice",
      courseId: "psych",
      unitId: "psych-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.4", [4]),
        mix("4.3", [5]),
        mix("4.6", [4]),
        mix("4.2", [4]),
        mix("4.5", [4]),
        mix("4.7", [5]),
        mix("4.3", [7]),
        mix("4.1", [6]),
        mix("4.4", [8]),
        mix("4.6", [6]),
        mix("4.2", [6]),
        mix("4.7", [6]),
        mix("4.5", [7]),
        mix("4.3", [4]),
        mix("4.4", [6]),
        mix("4.1", [9]),
        mix("4.6", [9]),
        mix("4.2", [9]),
        mix("4.3", [10]),
      ],
    },
  ],
};
