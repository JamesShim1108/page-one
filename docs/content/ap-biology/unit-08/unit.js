// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "bio-8",
  courseId: "bio",
  number: 8,
  title: "Ecology",
  period: "AP Exam weighting 10–15%",
  status: "ready",
  description:
    "Follow energy and atoms through an ecosystem, watch populations grow and level off, and see what happens when a species is added or lost.",
  quizzes: [
    {
      id: "bio-8-practice",
      courseId: "bio",
      unitId: "bio-8",
      title: "Unit 8 mixed practice",
      quizType: "unit",
      selections: [
        mix("8.1", [4]),
        mix("8.2", [4]),
        mix("8.3", [4]),
        mix("8.4", [4]),
        mix("8.5", [4]),
        mix("8.6", [4]),
        mix("8.7", [4]),
        mix("8.1", [6]),
        mix("8.2", [6]),
        mix("8.3", [6]),
        mix("8.4", [6]),
        mix("8.5", [6]),
        mix("8.6", [6]),
        mix("8.7", [6]),
        mix("8.1", [9]),
        mix("8.2", [9]),
        mix("8.3", [9]),
        mix("8.4", [9]),
        mix("8.5", [9]),
        mix("8.6", [9]),
        mix("8.7", [9]),
      ],
    },
  ],
};
