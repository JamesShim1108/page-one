// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-2",
  courseId: "lang",
  number: 2,
  title: "Knowing Your Audience and Writing a Thesis",
  // CED: Skills 1.B, 2.B, 3.A, 3.B, 4.A, and 4.B.
  period: "Readers, values, and a thesis",
  status: "ready",
  description:
    "Learn how writers use what an audience believes, how they choose evidence for it, and how a thesis holds everything together.",
  quizzes: [
    {
      id: "lang-2-practice",
      courseId: "lang",
      unitId: "lang-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.1", [4]),
        mix("2.3", [4]),
        mix("2.2", [5]),
        mix("2.1", [7]),
        mix("2.3", [7]),
        mix("2.2", [7]),
        mix("2.3", [6]),
        mix("2.1", [9]),
        mix("2.2", [9]),
        mix("2.3", [8]),
        mix("2.1", [10]),
        mix("2.3", [10]),
      ],
    },
  ],
};
