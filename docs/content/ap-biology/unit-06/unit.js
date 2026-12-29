// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-6",
  courseId: "bio",
  number: 6,
  title: "Gene Expression and Regulation",
  period: "AP Exam weighting 12–16%",
  status: "ready",
  description:
    "Copy DNA, turn it into RNA and protein, find out how genes are switched on and off, and see what happens when a letter changes.",
  quizzes: [
    {
      id: "bio-6-practice",
      courseId: "bio",
      unitId: "bio-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [4]),
        mix("6.2", [4]),
        mix("6.3", [4]),
        mix("6.4", [4]),
        mix("6.5", [4]),
        mix("6.6", [4]),
        mix("6.7", [4]),
        mix("6.8", [4]),
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.4", [6]),
        mix("6.5", [6]),
        mix("6.6", [6]),
        mix("6.7", [6]),
        mix("6.8", [6]),
        mix("6.1", [9]),
        mix("6.2", [9]),
        mix("6.3", [9]),
        mix("6.4", [9]),
        mix("6.5", [9]),
        mix("6.6", [9]),
        mix("6.7", [9]),
        mix("6.8", [9]),
      ],
    },
  ],
};
