// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-7",
  courseId: "phys1",
  number: 7,
  title: "Oscillations",
  period: "AP Exam weighting 5–8%",
  status: "ready",
  description:
    "Analyze simple harmonic motion in springs and pendulums through graphs, equations, and energy.",
  quizzes: [
    {
      id: "phys1-7-practice",
      courseId: "phys1",
      unitId: "phys1-7",
      title: "Unit 7 mixed practice",
      quizType: "unit",
      selections: [
        mix("7.1", [4]),
        mix("7.2", [4]),
        mix("7.3", [4]),
        mix("7.4", [4]),
        mix("7.1", [6]),
        mix("7.2", [6]),
        mix("7.3", [6]),
        mix("7.4", [6]),
        mix("7.1", [7]),
        mix("7.2", [7]),
        mix("7.3", [7]),
        mix("7.4", [7]),
        mix("7.1", [8]),
        mix("7.2", [8]),
        mix("7.3", [8]),
        mix("7.4", [8]),
      ],
    },
  ],
};
