// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-3",
  courseId: "lang",
  number: 3,
  title: "Evidence and a Line of Reasoning",
  // CED: Skills 3.A, 4.A, 5.A, 5.C, 6.A, and 6.C.
  period: "Reasons that build on one another",
  status: "ready",
  description:
    "Follow an argument from step to step, find where one breaks, use other people’s work fairly, and write your first synthesis essay.",
  quizzes: [
    {
      id: "lang-3-practice",
      courseId: "lang",
      unitId: "lang-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.2", [4]),
        mix("3.3", [4]),
        mix("3.4", [4]),
        mix("3.1", [7]),
        mix("3.2", [7]),
        mix("3.3", [7]),
        mix("3.4", [6]),
        mix("3.2", [8]),
        mix("3.1", [6]),
        mix("3.4", [8]),
        mix("3.3", [6]),
        mix("3.4", [9]),
        mix("3.2", [10]),
        mix("3.3", [9]),
        mix("3.1", [10]),
      ],
    },
  ],
};
