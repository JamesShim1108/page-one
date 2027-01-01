// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "hug-3",
  courseId: "hug",
  number: 3,
  title: "Cultural Patterns and Processes",
  period: "AP Exam weighting 12–17%",
  status: "ready",
  description:
    "Examine how languages, religions, and cultural practices originate, diffuse, combine, and shape the landscape.",
  quizzes: [
    {
      id: "hug-3-practice",
      courseId: "hug",
      unitId: "hug-3",
      title: "Unit 3 mixed practice",
      quizType: "unit",
      selections: [
        mix("3.1", [4]),
        mix("3.4", [4]),
        mix("3.2", [4]),
        mix("3.7", [4]),
        mix("3.3", [4]),
        mix("3.8", [4]),
        mix("3.5", [4]),
        mix("3.6", [4]),
        mix("3.4", [5]),
        mix("3.2", [6]),
        mix("3.7", [7]),
        mix("3.1", [6]),
        mix("3.8", [6]),
        mix("3.5", [7]),
        mix("3.3", [7]),
        mix("3.6", [7]),
        mix("3.4", [8]),
        mix("3.8", [8]),
      ],
    },
  ],
};
