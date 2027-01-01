// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "apes-2",
  courseId: "apes",
  number: 2,
  title: "The Living World: Biodiversity",
  period: "AP Exam weighting 6–8%",
  status: "ready",
  description:
    "Examine how biodiversity supports resilience, what services ecosystems provide, and how communities change through succession.",
  quizzes: [
    {
      id: "apes-2-practice",
      courseId: "apes",
      unitId: "apes-2",
      title: "Unit 2 mixed practice",
      quizType: "unit",
      selections: [
        mix("2.3", [3]),
        mix("2.1", [3]),
        mix("2.6", [4]),
        mix("2.4", [8]),
        mix("2.2", [7]),
        mix("2.7", [5]),
        mix("2.5", [3]),
        mix("2.1", [7]),
        mix("2.6", [8]),
        mix("2.3", [7]),
        mix("2.7", [4]),
        mix("2.2", [5]),
        mix("2.4", [7]),
        mix("2.5", [8]),
        mix("2.7", [8]),
        mix("2.6", [7]),
      ],
    },
  ],
};
