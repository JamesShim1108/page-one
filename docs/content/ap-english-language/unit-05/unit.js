// Unit metadata and the unit practice quiz. The CED gives this unit no title, so the
// title is Page One's.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lang-5",
  courseId: "lang",
  number: 5,
  title: "Coherence and Word Choice",
  // CED: Skills 5.A, 5.B, 6.A, 6.B, 7.A, and 8.A.
  period: "Paragraphs, transitions, and exact words",
  status: "ready",
  description:
    "Read how Addams, Lincoln, and Muir develop coherent paragraphs and select precise language, and apply the same techniques in your own writing.",
  quizzes: [
    {
      id: "lang-5-practice",
      courseId: "lang",
      unitId: "lang-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.1", [8]),
        mix("5.2", [8]),
        mix("5.3", [8]),
        mix("5.4", [8]),
        mix("5.1", [10]),
        mix("5.2", [10]),
        mix("5.3", [10]),
        mix("5.4", [10]),
      ],
    },
  ],
};
