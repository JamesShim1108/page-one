// Builders for the topics that only AP Calculus BC has. Topics that both courses share are
// written in ap-calculus-ab and copied with fromAB() in from-ab.js.
import { courseKit } from "../course-kit.js";
import { frqStyle, skills } from "../ap-calculus-ab/kit.js";

export {
  graph,
  order,
  question,
  section,
  slopeField,
  sort,
  stimulus,
  table,
} from "../ap-calculus-ab/kit.js";

export const { lesson, bank, mix, frq } = courseKit({
  courseId: "calcbc",
  learn: "Understand the mathematics.",
  topics: {
    6.11: "Integrating Using Integration by Parts",
    6.12: "Using Linear Partial Fractions",
    6.13: "Evaluating Improper Integrals",
    6.14: "Selecting Techniques for Antidifferentiation",
    7.5: "Approximating Solutions Using Euler’s Method",
    7.9: "Logistic Models with Differential Equations",
    8.13: "The Arc Length of a Smooth, Planar Curve and Distance Traveled",
  },
  frqStyle,
  skills,
});
