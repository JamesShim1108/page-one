// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "phys1-6",
  courseId: "phys1",
  number: 6,
  title: "Energy and Momentum of Rotating Systems",
  period: "AP Exam weighting 5–8%",
  status: "ready",
  description:
    "Give spinning things energy and momentum, race them down a ramp, and send them into orbit.",
  quizzes: [
    {
      id: "phys1-6-practice",
      courseId: "phys1",
      unitId: "phys1-6",
      title: "Unit 6 mixed practice",
      quizType: "unit",
      selections: [
        mix("6.1", [4]),
        mix("6.2", [4]),
        mix("6.3", [4]),
        mix("6.4", [4]),
        mix("6.5", [4]),
        mix("6.6", [4]),
        mix("6.1", [6]),
        mix("6.2", [6]),
        mix("6.3", [6]),
        mix("6.4", [6]),
        mix("6.5", [6]),
        mix("6.6", [6]),
        mix("6.1", [7]),
        mix("6.2", [7]),
        mix("6.3", [7]),
        mix("6.4", [7]),
        mix("6.5", [7]),
        mix("6.6", [7]),
        mix("6.1", [8]),
        mix("6.2", [8]),
        mix("6.3", [8]),
        mix("6.4", [8]),
        mix("6.5", [8]),
        mix("6.6", [8]),
      ],
    },
  ],
};
