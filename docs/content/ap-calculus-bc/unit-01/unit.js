// Unit 1 is the same in AB and BC. Only its weight on the exam differs.
import { unit as shared } from "../../ap-calculus-ab/unit-01/unit.js";
import { fromAB } from "../from-ab.js";

export const unit = { ...fromAB(shared), period: "AP Exam weighting 5–10%" };
