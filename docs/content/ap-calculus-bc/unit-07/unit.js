// The AB unit plus the two BC-only topics. The unit quiz keeps the AB questions and adds
// two from each new topic.
import { unit as shared } from "../../ap-calculus-ab/unit-07/unit.js";
import { fromAB } from "../from-ab.js";
import { mix } from "../kit.js";

const base = fromAB(shared);
const [quiz] = base.quizzes;

export const unit = {
  ...base,
  period: "AP Exam weighting 5–10%",
  description:
    "Translate statements about rates into differential equations, interpret slope fields, approximate solutions with Euler’s method, and find particular solutions.",
  quizzes: [
    {
      ...quiz,
      selections: [
        ...quiz.selections,
        mix("7.5", [4]),
        mix("7.9", [4]),
        mix("7.5", [6]),
        mix("7.9", [6]),
      ],
    },
  ],
};
