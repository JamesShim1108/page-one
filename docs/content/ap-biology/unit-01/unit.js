// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-1",
  courseId: "bio",
  number: 1,
  title: "Chemistry of Life",
  period: "AP Exam weighting 8–11%",
  status: "ready",
  description:
    "Examine the properties of water, the major biological macromolecules, and how chemical bonds determine molecular function in a cell.",
  quizzes: [
    {
      id: "bio-1-practice",
      courseId: "bio",
      unitId: "bio-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.3", [4]),
        mix("1.1", [5]),
        mix("1.6", [4]),
        mix("1.5", [5]),
        mix("1.7", [5]),
        mix("1.2", [5]),
        mix("1.4", [4]),
        mix("1.6", [5]),
        mix("1.1", [4]),
        mix("1.7", [7]),
        mix("1.3", [5]),
        mix("1.5", [7]),
        mix("1.2", [6]),
        mix("1.4", [6]),
        mix("1.6", [8]),
        mix("1.7", [8]),
      ],
    },
  ],
};
