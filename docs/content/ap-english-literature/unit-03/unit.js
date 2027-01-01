// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-3",
  courseId: "lit",
  number: 3,
  title: "Longer Fiction or Drama I",
  period: "Multiple-choice weighting 15–18% with Units 6 and 9",
  status: "ready",
  description:
    "Read scenes from Frankenstein, Great Expectations, A Doll’s House, and Trifles. Trace a character through a complete work, and learn to write the literary argument essay, which provides no passage.",
  quizzes: [
    {
      id: "lit-3-practice",
      courseId: "lit",
      unitId: "lit-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.3", [4]),
        mix("3.2", [4]),
        mix("3.4", [4]),
        mix("3.5", [4]),
        mix("3.1", [6]),
        mix("3.4", [5]),
        mix("3.2", [5]),
        mix("3.3", [6]),
        mix("3.5", [6]),
        mix("3.2", [7]),
        mix("3.1", [7]),
        mix("3.4", [8]),
        mix("3.3", [8]),
        mix("3.2", [9]),
        mix("3.5", [8]),
      ],
    },
  ],
};
