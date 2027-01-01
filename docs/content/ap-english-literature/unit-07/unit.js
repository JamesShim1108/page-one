// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-7",
  courseId: "lit",
  number: 7,
  title: "Short Fiction III",
  period: "Multiple-choice weighting 42–49% with Units 1 and 4",
  status: "ready",
  description:
    "Read Joyce, Hawthorne, Crane, and Gilman. Identify epiphanies, analyze collective perspectives, and trace recurring images.",
  quizzes: [
    {
      id: "lit-7-practice",
      courseId: "lit",
      unitId: "lit-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [4]),
        mix("7.2", [4]),
        mix("7.3", [4]),
        mix("7.4", [4]),
        mix("7.5", [4]),
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.4", [6]),
        mix("7.5", [6]),
        mix("7.1", [8]),
        mix("7.2", [8]),
        mix("7.3", [8]),
        mix("7.4", [8]),
        mix("7.5", [8]),
        mix("7.1", [10]),
        mix("7.2", [10]),
        mix("7.3", [10]),
        mix("7.4", [10]),
        mix("7.5", [10]),
      ],
    },
  ],
};
