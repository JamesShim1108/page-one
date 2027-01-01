// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-1",
  courseId: "lang",
  number: 1,
  title: "The Rhetorical Situation and Claims",
  // CED: Skills 1.A, 3.A, and 4.A.
  period: "Who is speaking, to whom, and why",
  status: "ready",
  description:
    "Analyze a text through its context, audience, and purpose. Then identify its claims, and write an argumentative paragraph.",
  quizzes: [
    {
      id: "lang-1-practice",
      courseId: "lang",
      unitId: "lang-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.1", [4]),
        mix("1.3", [4]),
        mix("1.2", [4]),
        mix("1.1", [6]),
        mix("1.2", [6]),
        mix("1.3", [6]),
        mix("1.1", [8]),
        mix("1.2", [9]),
        mix("1.3", [7]),
        mix("1.1", [9]),
        mix("1.3", [9]),
        mix("1.2", [10]),
      ],
    },
  ],
};
