// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-3",
  courseId: "phys1",
  number: 3,
  title: "Work, Energy, and Power",
  period: "AP Exam weighting 18–23%",
  status: "ready",
  description:
    "Follow energy as it moves between motion, height, springs, and heat, and measure how fast it goes.",
  quizzes: [
    {
      id: "phys1-3-practice",
      courseId: "phys1",
      unitId: "phys1-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.2", [4]),
        mix("3.3", [4]),
        mix("3.4", [4]),
        mix("3.5", [4]),
        mix("3.1", [6]),
        mix("3.2", [6]),
        mix("3.3", [6]),
        mix("3.4", [6]),
        mix("3.5", [6]),
        mix("3.1", [7]),
        mix("3.2", [7]),
        mix("3.3", [7]),
        mix("3.4", [7]),
        mix("3.5", [7]),
        mix("3.1", [8]),
        mix("3.2", [8]),
        mix("3.3", [8]),
        mix("3.4", [8]),
        mix("3.5", [8]),
      ],
    },
  ],
};
