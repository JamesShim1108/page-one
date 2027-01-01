// The AB unit plus arc length. The unit quiz keeps the AB questions and adds two.
import { unit as shared } from "../../ap-calculus-ab/unit-08/unit.js";
import { fromAB } from "../from-ab.js";
import { mix } from "../kit.js";

const base = fromAB(shared);
const [quiz] = base.quizzes;

export const unit = {
  ...base,
  period: "AP Exam weighting 5–10%",
  description:
    "Apply definite integrals to average value, distance, area, volume, and arc length.",
  quizzes: [
    { ...quiz, selections: [...quiz.selections, mix("8.13", [4]), mix("8.13", [6])] },
  ],
};
