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
    9.1: "Defining and Differentiating Parametric Equations",
    9.2: "Second Derivatives of Parametric Equations",
    9.3: "Finding Arc Lengths of Curves Given by Parametric Equations",
    9.4: "Defining and Differentiating Vector-Valued Functions",
    9.5: "Integrating Vector-Valued Functions",
    9.6: "Solving Motion Problems Using Parametric and Vector-Valued Functions",
    9.7: "Defining Polar Coordinates and Differentiating in Polar Form",
    9.8: "Finding the Area of a Polar Region or the Area Bounded by a Single Polar Curve",
    9.9: "Finding the Area of the Region Bounded by Two Polar Curves",
    10.1: "Defining Convergent and Divergent Infinite Series",
    10.2: "Working with Geometric Series",
    10.3: "The nth Term Test for Divergence",
    10.4: "Integral Test for Convergence",
    10.5: "Harmonic Series and p-Series",
    10.6: "Comparison Tests for Convergence",
    10.7: "Alternating Series Test for Convergence",
    10.8: "Ratio Test for Convergence",
    10.9: "Determining Absolute or Conditional Convergence",
    "10.10": "Alternating Series Error Bound",
    10.11: "Finding Taylor Polynomial Approximations of Functions",
    10.12: "Lagrange Error Bound",
    10.13: "Radius and Interval of Convergence of Power Series",
    10.14: "Finding Taylor or Maclaurin Series for a Function",
    10.15: "Representing Functions as Power Series",
  },
  frqStyle,
  skills,
});
