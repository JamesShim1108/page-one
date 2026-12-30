// The AB unit plus the three BC-only topics. The unit quiz keeps the AB questions and adds
// two from each new topic.
import { unit as shared } from "../../ap-calculus-ab/unit-06/unit.js";
import { fromAB } from "../from-ab.js";
import { mix } from "../kit.js";

const base = fromAB(shared);
const [quiz] = base.quizzes;

export const unit = {
  ...base,
  period: "AP Exam weighting 15–20%",
  description:
    "Interpret accumulation as a definite integral, connect integrals and derivatives through the Fundamental Theorem, and develop all of the integration techniques required for BC.",
  quizzes: [
    {
      ...quiz,
      selections: [
        ...quiz.selections,
        mix("6.13", [5]),
        mix("6.11", [5]),
        mix("6.12", [5]),
        mix("6.13", [6]),
        mix("6.11", [6]),
        mix("6.12", [7]),
      ],
    },
  ],
};
