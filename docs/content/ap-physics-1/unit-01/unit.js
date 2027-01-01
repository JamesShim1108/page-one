// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-1",
  courseId: "phys1",
  number: 1,
  title: "Kinematics",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Describe one- and two-dimensional motion with vectors, graphs, and the kinematic equations.",
  quizzes: [
    {
      id: "phys1-1-practice",
      courseId: "phys1",
      unitId: "phys1-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.1", [4]),
        mix("1.2", [4]),
        mix("1.3", [4]),
        mix("1.4", [4]),
        mix("1.5", [4]),
        mix("1.1", [6]),
        mix("1.2", [6]),
        mix("1.3", [6]),
        mix("1.4", [6]),
        mix("1.5", [6]),
        mix("1.1", [7]),
        mix("1.2", [7]),
        mix("1.3", [7]),
        mix("1.4", [7]),
        mix("1.5", [7]),
        mix("1.1", [8]),
        mix("1.2", [8]),
        mix("1.3", [8]),
        mix("1.4", [8]),
        mix("1.5", [8]),
      ],
    },
  ],
};
