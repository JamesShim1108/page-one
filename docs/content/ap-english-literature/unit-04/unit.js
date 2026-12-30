// Unit metadata and the unit practice quiz. The title and weighting follow the CED.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "lit-4",
  courseId: "lit",
  number: 4,
  title: "Short Fiction II",
  period: "Multiple-choice weighting 42–49% with Units 1 and 7",
  status: "ready",
  description:
    "Read Hawthorne, Poe, Maupassant, and Woolf. Analyze conflict between characters, the relationship between setting and mood, and what a narrator reveals unintentionally.",
  quizzes: [
    {
      id: "lit-4-practice",
      courseId: "lit",
      unitId: "lit-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.2", [4]),
        mix("4.3", [4]),
        mix("4.4", [4]),
        mix("4.5", [4]),
        mix("4.1", [6]),
        mix("4.2", [6]),
        mix("4.3", [6]),
        mix("4.4", [6]),
        mix("4.5", [6]),
        mix("4.1", [8]),
        mix("4.2", [8]),
        mix("4.3", [8]),
        mix("4.4", [8]),
        mix("4.5", [8]),
        mix("4.1", [10]),
        mix("4.2", [10]),
        mix("4.3", [10]),
        mix("4.4", [10]),
        mix("4.5", [10]),
      ],
    },
  ],
};
