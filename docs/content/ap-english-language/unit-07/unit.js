// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-7",
  courseId: "lang",
  number: 7,
  title: "Complexity and Counterarguments",
  // CED: Skills 1.A, 2.A, 3.C, 4.C, 7.B, 7.C, 8.B, and 8.C.
  period: "Careful claims and strong sentences",
  status: "ready",
  description:
    "Say exactly as much as you can prove, put the weight of a sentence where you want it, and make every mark of punctuation do some work.",
  quizzes: [
    {
      id: "lang-7-practice",
      courseId: "lang",
      unitId: "lang-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [4]),
        mix("7.2", [4]),
        mix("7.3", [4]),
        mix("7.1", [5]),
        mix("7.2", [5]),
        mix("7.3", [5]),
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.1", [8]),
        mix("7.2", [8]),
        mix("7.3", [8]),
        mix("7.1", [10]),
        mix("7.2", [10]),
        mix("7.3", [10]),
      ],
    },
  ],
};
