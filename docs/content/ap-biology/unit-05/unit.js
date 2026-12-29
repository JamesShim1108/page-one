// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-5",
  courseId: "bio",
  number: 5,
  title: "Heredity",
  period: "AP Exam weighting 8–11%",
  status: "ready",
  description:
    "Follow chromosomes through meiosis, use Mendel’s ratios and test them, and find out what it means when the numbers do not fit.",
  quizzes: [
    {
      id: "bio-5-practice",
      courseId: "bio",
      unitId: "bio-5",
      title: "Unit 5 mixed practice",
      quizType: "unit",
      selections: [
        mix("5.1", [4]),
        mix("5.2", [4]),
        mix("5.3", [4]),
        mix("5.4", [4]),
        mix("5.5", [4]),
        mix("5.1", [6]),
        mix("5.2", [6]),
        mix("5.3", [6]),
        mix("5.4", [6]),
        mix("5.5", [6]),
        mix("5.1", [8]),
        mix("5.2", [8]),
        mix("5.3", [8]),
        mix("5.4", [8]),
        mix("5.5", [8]),
        mix("5.1", [10]),
        mix("5.2", [10]),
        mix("5.3", [10]),
        mix("5.4", [10]),
        mix("5.5", [10]),
      ],
    },
  ],
};
