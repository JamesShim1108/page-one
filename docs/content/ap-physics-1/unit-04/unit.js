// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-4",
  courseId: "phys1",
  number: 4,
  title: "Linear Momentum",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Apply impulse and the conservation of momentum to collisions, explosions, and other interactions.",
  quizzes: [
    {
      id: "phys1-4-practice",
      courseId: "phys1",
      unitId: "phys1-4",
      title: "Unit 4 mixed practice",
      quizType: "unit",
      selections: [
        mix("4.1", [4]),
        mix("4.2", [4]),
        mix("4.3", [4]),
        mix("4.4", [4]),
        mix("4.1", [6]),
        mix("4.2", [6]),
        mix("4.3", [6]),
        mix("4.4", [6]),
        mix("4.1", [7]),
        mix("4.2", [7]),
        mix("4.3", [7]),
        mix("4.4", [7]),
        mix("4.1", [8]),
        mix("4.2", [8]),
        mix("4.3", [8]),
        mix("4.4", [8]),
      ],
    },
  ],
};
