// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-8",
  courseId: "phys1",
  number: 8,
  title: "Fluids",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Examine density, pressure, buoyancy, and the conservation laws that govern moving fluids.",
  quizzes: [
    {
      id: "phys1-8-practice",
      courseId: "phys1",
      unitId: "phys1-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [4]),
        mix("8.2", [4]),
        mix("8.3", [4]),
        mix("8.4", [4]),
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.4", [6]),
        mix("8.1", [7]),
        mix("8.2", [7]),
        mix("8.3", [7]),
        mix("8.4", [7]),
        mix("8.1", [8]),
        mix("8.2", [8]),
        mix("8.3", [8]),
        mix("8.4", [8]),
      ],
    },
  ],
};
