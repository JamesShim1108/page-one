// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "calcbc-10",
  courseId: "calcbc",
  number: 10,
  title: "Infinite Sequences and Series",
  period: "AP Exam weighting 15–20%",
  status: "ready",
  description:
    "Add up infinitely many terms: find out which series converge, how close a partial sum is, and how to write functions as power series.",
  quizzes: [
    {
      id: "calcbc-10-practice",
      courseId: "calcbc",
      unitId: "calcbc-10",
      title: "Unit 10 mixed practice",
      quizType: "unit",
      selections: [
        mix("10.1", [6]),
        mix("10.2", [6]),
        mix("10.3", [6]),
        mix("10.4", [6]),
        mix("10.5", [6]),
        mix("10.6", [6]),
        mix("10.7", [6]),
        mix("10.8", [6]),
        mix("10.9", [6]),
        mix("10.10", [6]),
        mix("10.11", [6]),
        mix("10.12", [6]),
        mix("10.13", [6]),
        mix("10.14", [6]),
        mix("10.15", [6]),
        mix("10.1", [4]),
        mix("10.3", [4]),
        mix("10.5", [4]),
        mix("10.7", [4]),
        mix("10.9", [4]),
        mix("10.11", [4]),
        mix("10.13", [4]),
        mix("10.15", [4]),
      ],
    },
  ],
};
