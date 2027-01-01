// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-5",
  courseId: "lit",
  number: 5,
  title: "Poetry II",
  period: "Multiple-choice weighting 36–45% with Units 2 and 8",
  status: "ready",
  description:
    "Read Shelley, Whitman, Burns, Hardy, Keats, Dickinson, and Lazarus. Examine the expectations created by form, the development of extended metaphors, and the function of allusion.",
  quizzes: [
    {
      id: "lit-5-practice",
      courseId: "lit",
      unitId: "lit-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.5", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.5", [6]),
        mix("5.1", [8]),
        mix("5.2", [8]),
        mix("5.3", [8]),
        mix("5.4", [8]),
        mix("5.5", [8]),
        mix("5.1", [10]),
        mix("5.2", [10]),
        mix("5.3", [10]),
        mix("5.4", [10]),
        mix("5.5", [10]),
      ],
    },
  ],
};
