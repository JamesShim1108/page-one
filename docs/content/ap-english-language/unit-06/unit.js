// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-6",
  courseId: "lang",
  number: 6,
  title: "Many Sources, One Position",
  // CED: Skills 3.A, 3.B, 4.A, 4.B, 7.A, and 8.A.
  period: "Synthesis and tone",
  status: "ready",
  description:
    "Evaluate the perspectives and limitations of sources, revise a thesis in response to new evidence, and analyze shifts in tone in a letter by Lincoln.",
  quizzes: [
    {
      id: "lang-6-practice",
      courseId: "lang",
      unitId: "lang-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [4]),
        mix("6.2", [4]),
        mix("6.3", [4]),
        mix("6.1", [5]),
        mix("6.2", [5]),
        mix("6.3", [5]),
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.1", [8]),
        mix("6.2", [8]),
        mix("6.3", [8]),
        mix("6.1", [10]),
        mix("6.2", [10]),
        mix("6.3", [10]),
      ],
    },
  ],
};
