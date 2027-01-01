// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-1",
  courseId: "lit",
  number: 1,
  title: "Short Fiction I",
  period: "Multiple-choice weighting 42–49% with Units 4 and 7",
  status: "ready",
  description:
    "Read three short stories closely. Examine the functions of character, setting, plot, and narration, and learn to write about them.",
  quizzes: [
    {
      id: "lit-1-practice",
      courseId: "lit",
      unitId: "lit-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.1", [4]),
        mix("1.3", [4]),
        mix("1.4", [4]),
        mix("1.2", [4]),
        mix("1.5", [4]),
        mix("1.4", [5]),
        mix("1.1", [6]),
        mix("1.3", [6]),
        mix("1.2", [8]),
        mix("1.5", [6]),
        mix("1.4", [6]),
        mix("1.3", [8]),
        mix("1.1", [8]),
        mix("1.4", [8]),
        mix("1.5", [8]),
      ],
    },
  ],
};
