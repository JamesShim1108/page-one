// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-2",
  courseId: "lit",
  number: 2,
  title: "Poetry I",
  period: "Multiple-choice weighting 36–45% with Units 5 and 8",
  status: "ready",
  description:
    "Read poems by Shakespeare, Dickinson, Dunbar, Housman, Frost, and Millay. Identify the speaker, locate shifts within a poem, and interpret figurative comparisons.",
  quizzes: [
    {
      id: "lit-2-practice",
      courseId: "lit",
      unitId: "lit-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.1", [4]),
        mix("2.3", [5]),
        mix("2.2", [4]),
        mix("2.5", [4]),
        mix("2.4", [4]),
        mix("2.6", [5]),
        mix("2.1", [6]),
        mix("2.4", [5]),
        mix("2.3", [6]),
        mix("2.2", [6]),
        mix("2.5", [5]),
        mix("2.6", [6]),
        mix("2.3", [7]),
        mix("2.1", [8]),
        mix("2.4", [8]),
        mix("2.2", [9]),
        mix("2.5", [9]),
        mix("2.6", [9]),
      ],
    },
  ],
};
