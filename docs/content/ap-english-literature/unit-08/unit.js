// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-8",
  courseId: "lit",
  number: 8,
  title: "Poetry III",
  period: "Multiple-choice weighting 36–45% with Units 2 and 5",
  status: "ready",
  description:
    "Read Frost, McKay, Blake, and Donne. Find where a pattern breaks, follow a strange comparison to its end, and leave room for a second reading.",
  quizzes: [
    {
      id: "lit-8-practice",
      courseId: "lit",
      unitId: "lit-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [4]),
        mix("8.2", [4]),
        mix("8.3", [4]),
        mix("8.4", [4]),
        mix("8.5", [4]),
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.4", [6]),
        mix("8.5", [6]),
        mix("8.1", [8]),
        mix("8.2", [8]),
        mix("8.3", [8]),
        mix("8.4", [8]),
        mix("8.5", [8]),
        mix("8.1", [10]),
        mix("8.2", [10]),
        mix("8.3", [10]),
        mix("8.4", [10]),
        mix("8.5", [10]),
      ],
    },
  ],
};
