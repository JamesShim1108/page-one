// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-9",
  courseId: "lang",
  number: 9,
  title: "Arguments in Conversation",
  // CED: Skills 3.C and 4.C.
  period: "Concession and rebuttal",
  status: "ready",
  description:
    "Give a point away, answer it, or prove it wrong, and let the other side speak well enough that your answer means something.",
  quizzes: [
    {
      id: "lang-9-practice",
      courseId: "lang",
      unitId: "lang-9",
      title: "Unit 9 mixed practice",
      quizType: "unit",
      selections: [
        mix("9.1", [4]),
        mix("9.2", [4]),
        mix("9.1", [5]),
        mix("9.2", [5]),
        mix("9.1", [6]),
        mix("9.2", [6]),
        mix("9.1", [7]),
        mix("9.2", [7]),
        mix("9.1", [8]),
        mix("9.2", [8]),
        mix("9.1", [9]),
        mix("9.2", [9]),
        mix("9.1", [10]),
        mix("9.2", [10]),
      ],
    },
  ],
};
