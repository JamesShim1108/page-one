// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-4",
  courseId: "bio",
  number: 4,
  title: "Cell Communication and Cell Cycle",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Follow a signal from the outside of a cell to its answer inside, see how the body keeps itself steady, and learn how one cell becomes two without losing anything.",
  quizzes: [
    {
      id: "bio-4-practice",
      courseId: "bio",
      unitId: "bio-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.5", [4]),
        mix("4.2", [4]),
        mix("4.4", [4]),
        mix("4.6", [4]),
        mix("4.3", [4]),
        mix("4.5", [5]),
        mix("4.1", [6]),
        mix("4.4", [6]),
        mix("4.2", [5]),
        mix("4.6", [6]),
        mix("4.3", [6]),
        mix("4.5", [8]),
        mix("4.2", [7]),
        mix("4.4", [8]),
        mix("4.1", [8]),
        mix("4.3", [8]),
        mix("4.6", [7]),
      ],
    },
  ],
};
