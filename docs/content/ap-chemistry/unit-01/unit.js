// Unit metadata and the unit practice quiz. Topic order comes from each lesson.
import { mix } from "../kit.js";

export const unit = {
  schemaVersion: 1,
  id: "chem-1",
  courseId: "chem",
  number: 1,
  title: "Atomic Structure and Properties",
  period: "AP Exam weighting 7–9%",
  status: "ready",
  description:
    "Count atoms by weighing them, read spectra, and use Coulomb’s law to explain the periodic table.",
  quizzes: [
    {
      id: "chem-1-practice",
      courseId: "chem",
      unitId: "chem-1",
      title: "Unit 1 mixed practice",
      quizType: "unit",
      selections: [
        mix("1.7", [4]),
        mix("1.1", [7]),
        mix("1.6", [5]),
        mix("1.3", [7]),
        mix("1.5", [8]),
        mix("1.2", [7]),
        mix("1.8", [5]),
        mix("1.4", [5]),
        mix("1.7", [8]),
        mix("1.6", [7]),
        mix("1.1", [8]),
        mix("1.5", [4]),
        mix("1.4", [7]),
        mix("1.8", [8]),
        mix("1.3", [5]),
        mix("1.2", [6]),
      ],
    },
  ],
};
