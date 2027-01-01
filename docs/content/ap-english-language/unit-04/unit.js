// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-4",
  courseId: "lang",
  number: 4,
  title: "Introductions, Conclusions, and Methods",
  // CED: Skills 1.A, 2.A, 3.B, 4.B, 5.C, and 6.C.
  period: "Openings, endings, and comparisons",
  status: "ready",
  description:
    "Read how Du Bois, Thoreau, Twain, and Chesterton introduce, conclude, compare, and define, and apply the same methods in your own essays.",
  quizzes: [
    {
      id: "lang-4-practice",
      courseId: "lang",
      unitId: "lang-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.3", [4]),
        mix("4.2", [5]),
        mix("4.4", [4]),
        mix("4.1", [6]),
        mix("4.3", [5]),
        mix("4.4", [6]),
        mix("4.2", [6]),
        mix("4.1", [8]),
        mix("4.3", [7]),
        mix("4.4", [5]),
        mix("4.2", [8]),
        mix("4.1", [10]),
        mix("4.3", [9]),
        mix("4.4", [9]),
        mix("4.2", [10]),
      ],
    },
  ],
};
