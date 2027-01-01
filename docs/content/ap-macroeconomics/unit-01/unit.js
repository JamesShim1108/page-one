// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "macro-1",
  courseId: "macro",
  number: 1,
  title: "Basic Economic Concepts",
  period: "AP Exam weighting 5–10%",
  status: "ready",
  description:
    "Study scarcity, comparative advantage, and the supply and demand model that underlies every later unit.",
  quizzes: [
    {
      id: "macro-1-practice",
      courseId: "macro",
      unitId: "macro-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.1", [4]),
        mix("1.2", [4]),
        mix("1.3", [4]),
        mix("1.4", [4]),
        mix("1.5", [4]),
        mix("1.6", [4]),
        mix("1.1", [6]),
        mix("1.2", [6]),
        mix("1.3", [6]),
        mix("1.4", [6]),
        mix("1.5", [6]),
        mix("1.6", [6]),
        mix("1.1", [7]),
        mix("1.2", [7]),
        mix("1.3", [7]),
        mix("1.4", [7]),
        mix("1.5", [7]),
        mix("1.6", [7]),
        mix("1.1", [8]),
        mix("1.2", [8]),
        mix("1.3", [8]),
        mix("1.4", [8]),
        mix("1.5", [8]),
        mix("1.6", [8]),
      ],
    },
  ],
};
