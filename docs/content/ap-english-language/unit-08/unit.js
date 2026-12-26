// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-8",
  courseId: "lang",
  number: 8,
  title: "Style for an Audience",
  // CED: Skills 1.B, 2.B, 7.A, 7.B, 8.A, and 8.B.
  period: "Shared comparisons, irony, and asides",
  status: "ready",
  description:
    "Borrow a comparison that your audience already owns, tell a mask from a face, and put every phrase beside the word it describes.",
  quizzes: [
    {
      id: "lang-8-practice",
      courseId: "lang",
      unitId: "lang-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [4]),
        mix("8.2", [4]),
        mix("8.3", [4]),
        mix("8.1", [5]),
        mix("8.2", [5]),
        mix("8.3", [5]),
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.1", [8]),
        mix("8.2", [8]),
        mix("8.3", [8]),
        mix("8.1", [10]),
        mix("8.2", [10]),
        mix("8.3", [10]),
      ],
    },
  ],
};
