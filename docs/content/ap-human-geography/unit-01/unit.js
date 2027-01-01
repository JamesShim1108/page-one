// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "hug-1",
  courseId: "hug",
  number: 1,
  title: "Thinking Geographically",
  period: "AP Exam weighting 8–10%",
  status: "ready",
  description:
    "Study the foundations of the course: maps, geographic data, scale, regions, and the concepts that link people to places.",
  quizzes: [
    {
      id: "hug-1-practice",
      courseId: "hug",
      unitId: "hug-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.4", [4]),
        mix("1.1", [5]),
        mix("1.7", [5]),
        mix("1.6", [4]),
        mix("1.2", [4]),
        mix("1.5", [4]),
        mix("1.3", [5]),
        mix("1.1", [7]),
        mix("1.4", [6]),
        mix("1.6", [7]),
        mix("1.7", [8]),
        mix("1.2", [7]),
        mix("1.5", [8]),
        mix("1.3", [8]),
        mix("1.1", [8]),
        mix("1.6", [6]),
      ],
    },
  ],
};
