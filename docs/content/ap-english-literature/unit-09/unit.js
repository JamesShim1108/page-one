// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-9",
  courseId: "lit",
  number: 9,
  title: "Longer Fiction or Drama III",
  period: "Multiple-choice weighting 15–18% with Units 3 and 6",
  status: "ready",
  description:
    "Read Austen, Shakespeare, Ibsen, and Twain. Use the people who never change, study a chance that is missed, listen to a door, and get ready for the last essay.",
  quizzes: [
    {
      id: "lit-9-practice",
      courseId: "lit",
      unitId: "lit-9",
      title: "Unit 9 mixed practice",
      quizType: "unit",
      selections: [
        mix("9.1", [4]),
        mix("9.2", [4]),
        mix("9.3", [4]),
        mix("9.4", [4]),
        mix("9.5", [4]),
        mix("9.1", [6]),
        mix("9.2", [6]),
        mix("9.3", [6]),
        mix("9.4", [6]),
        mix("9.5", [6]),
        mix("9.1", [8]),
        mix("9.2", [8]),
        mix("9.3", [8]),
        mix("9.4", [8]),
        mix("9.5", [8]),
        mix("9.1", [10]),
        mix("9.2", [10]),
        mix("9.3", [10]),
        mix("9.4", [10]),
        mix("9.5", [10]),
      ],
    },
  ],
};
