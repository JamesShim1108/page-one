// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-1",
  courseId: "apes",
  number: 1,
  title: "The Living World: Ecosystems",
  period: "AP Exam weighting 6–8%",
  status: "ready",
  description:
    "Examine how species partition resources, how matter cycles through ecosystems, and why available energy decreases at higher trophic levels.",
  quizzes: [
    {
      id: "apes-1-practice",
      courseId: "apes",
      unitId: "apes-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.10", [3]),
        mix("1.5", [5]),
        mix("1.2", [4]),
        mix("1.8", [5]),
        mix("1.6", [3]),
        mix("1.11", [3]),
        mix("1.4", [5]),
        mix("1.1", [4]),
        mix("1.7", [7]),
        mix("1.3", [8]),
        mix("1.9", [8]),
        mix("1.5", [8]),
        mix("1.8", [7]),
        mix("1.11", [8]),
        mix("1.10", [7]),
        mix("1.4", [8]),
      ],
    },
  ],
};
