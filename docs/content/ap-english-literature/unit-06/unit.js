// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-6",
  courseId: "lit",
  number: 6,
  title: "Longer Fiction or Drama II",
  period: "Multiple-choice weighting 15–18% with Units 3 and 9",
  status: "ready",
  description:
    "Read scenes from Macbeth and The Great Gatsby. Watch a man argue against himself and lose, and learn when to doubt a charming narrator.",
  quizzes: [
    {
      id: "lit-6-practice",
      courseId: "lit",
      unitId: "lit-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [4]),
        mix("6.2", [4]),
        mix("6.3", [4]),
        mix("6.4", [4]),
        mix("6.5", [4]),
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.4", [6]),
        mix("6.5", [6]),
        mix("6.1", [8]),
        mix("6.2", [8]),
        mix("6.3", [8]),
        mix("6.4", [8]),
        mix("6.5", [8]),
        mix("6.1", [10]),
        mix("6.2", [10]),
        mix("6.3", [10]),
        mix("6.4", [10]),
        mix("6.5", [10]),
      ],
    },
  ],
};
