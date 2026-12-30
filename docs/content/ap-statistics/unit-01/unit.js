// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "stats-1",
  courseId: "stats",
  number: 1,
  title: "Exploring One-Variable Data and Collecting Data",
  period: "AP Exam weighting 20–30%",
  status: "ready",
  description:
    "Describe distributions of one variable with graphs and summary statistics, and learn to collect data through sound study design.",
  quizzes: [
    {
      id: "stats-1-practice",
      courseId: "stats",
      unitId: "stats-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.6", [7]),
        mix("1.10", [5]),
        mix("1.7", [4]),
        mix("1.12", [5]),
        mix("1.9", [5]),
        mix("1.3", [8]),
        mix("1.13", [4]),
        mix("1.8", [5]),
        mix("1.2", [6]),
        mix("1.11", [4]),
        mix("1.5", [5]),
        mix("1.10", [6]),
        mix("1.4", [6]),
        mix("1.7", [6]),
        mix("1.13", [6]),
        mix("1.12", [7]),
        mix("1.9", [7]),
        mix("1.1", [6]),
        mix("1.8", [8]),
        mix("1.11", [7]),
      ],
    },
  ],
};
