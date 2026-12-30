// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-3",
  courseId: "bio",
  number: 3,
  title: "Cellular Energetics",
  period: "AP Exam weighting 12–16%",
  status: "ready",
  description:
    "Explain how enzymes catalyze reactions, how photosynthesis stores light energy, and how cellular respiration releases energy from food.",
  quizzes: [
    {
      id: "bio-3-practice",
      courseId: "bio",
      unitId: "bio-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.4", [4]),
        mix("3.2", [4]),
        mix("3.5", [4]),
        mix("3.3", [4]),
        mix("3.4", [5]),
        mix("3.2", [5]),
        mix("3.5", [5]),
        mix("3.1", [6]),
        mix("3.3", [5]),
        mix("3.5", [6]),
        mix("3.4", [6]),
        mix("3.2", [7]),
        mix("3.3", [8]),
        mix("3.4", [8]),
        mix("3.5", [8]),
      ],
    },
  ],
};
