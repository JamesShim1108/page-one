// AP Calculus AB topic titles and practices, passed to the shared course kit.
import { courseKit } from "../course-kit.js";

export { order, question, section, sort, stimulus, table } from "../course-kit.js";

export const frqStyle = {
  exam: "AP Calculus",
  instructions:
    "No calculator. Allow about 15 minutes. Show the setup for every answer, because points go to the work as well as the result. You can work on paper and type only the key lines.",
  placeholder: "Write the setup, and then the answer.",
  scaffold: [
    [
      "Set up",
      "Write the equation, limit, or derivative that you need before you put in numbers.",
    ],
    ["Check conditions", "Before you use a theorem, say why it applies."],
    [
      "Finish the sentence",
      "Give units when there is a context, and a reason when the part asks you to justify.",
    ],
  ],
};

export const skills = {
  1: "procedures",
  2: "representations",
  3: "justification",
  4: "notation",
};

const kit = courseKit({
  courseId: "calcab",
  learn: "Understand the mathematics.",
  topics: {
    1.1: "Introducing Calculus: Can Change Occur at an Instant?",
    1.2: "Defining Limits and Using Limit Notation",
    1.3: "Estimating Limit Values from Graphs",
    1.4: "Estimating Limit Values from Tables",
    1.5: "Determining Limits Using Algebraic Properties of Limits",
    1.6: "Determining Limits Using Algebraic Manipulation",
    1.7: "Selecting Procedures for Determining Limits",
    1.8: "Determining Limits Using the Squeeze Theorem",
    1.9: "Connecting Multiple Representations of Limits",
    "1.10": "Exploring Types of Discontinuities",
    1.11: "Defining Continuity at a Point",
    1.12: "Confirming Continuity over an Interval",
    1.13: "Removing Discontinuities",
    1.14: "Connecting Infinite Limits and Vertical Asymptotes",
    1.15: "Connecting Limits at Infinity and Horizontal Asymptotes",
    1.16: "Working with the Intermediate Value Theorem (IVT)",
    2.1: "Defining Average and Instantaneous Rates of Change at a Point",
    2.2: "Defining the Derivative of a Function and Using Derivative Notation",
    2.3: "Estimating Derivatives of a Function at a Point",
    2.4: "Connecting Differentiability and Continuity: Determining When Derivatives Do and Do Not Exist",
    2.5: "Applying the Power Rule",
    2.6: "Derivative Rules: Constant, Sum, Difference, and Constant Multiple",
    2.7: "Derivatives of cos x, sin x, eˣ, and ln x",
    2.8: "The Product Rule",
    2.9: "The Quotient Rule",
    "2.10":
      "Finding the Derivatives of Tangent, Cotangent, Secant, and/or Cosecant Functions",
    3.1: "The Chain Rule",
    3.2: "Implicit Differentiation",
    3.3: "Differentiating Inverse Functions",
    3.4: "Differentiating Inverse Trigonometric Functions",
    3.5: "Selecting Procedures for Calculating Derivatives",
    3.6: "Calculating Higher-Order Derivatives",
    4.1: "Interpreting the Meaning of the Derivative in Context",
    4.2: "Straight-Line Motion: Connecting Position, Velocity, and Acceleration",
    4.3: "Rates of Change in Applied Contexts Other Than Motion",
    4.4: "Introduction to Related Rates",
    4.5: "Solving Related Rates Problems",
    4.6: "Approximating Values of a Function Using Local Linearity and Linearization",
    4.7: "Using L’Hospital’s Rule for Determining Limits of Indeterminate Forms",
    5.1: "Using the Mean Value Theorem",
    5.2: "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points",
    5.3: "Determining Intervals on Which a Function Is Increasing or Decreasing",
    5.4: "Using the First Derivative Test to Determine Relative (Local) Extrema",
    5.5: "Using the Candidates Test to Determine Absolute (Global) Extrema",
    5.6: "Determining Concavity of Functions over Their Domains",
    5.7: "Using the Second Derivative Test to Determine Extrema",
    5.8: "Sketching Graphs of Functions and Their Derivatives",
    5.9: "Connecting a Function, Its First Derivative, and Its Second Derivative",
    "5.10": "Introduction to Optimization Problems",
    5.11: "Solving Optimization Problems",
    5.12: "Exploring Behaviors of Implicit Relations",
    6.1: "Exploring Accumulations of Change",
    6.2: "Approximating Areas with Riemann Sums",
    6.3: "Riemann Sums, Summation Notation, and Definite Integral Notation",
    6.4: "The Fundamental Theorem of Calculus and Accumulation Functions",
    6.5: "Interpreting the Behavior of Accumulation Functions Involving Area",
    6.6: "Applying Properties of Definite Integrals",
    6.7: "The Fundamental Theorem of Calculus and Definite Integrals",
    6.8: "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation",
    6.9: "Integrating Using Substitution",
    "6.10": "Integrating Functions Using Long Division and Completing the Square",
    6.14: "Selecting Techniques for Antidifferentiation",
    7.1: "Modeling Situations with Differential Equations",
    7.2: "Verifying Solutions for Differential Equations",
    7.3: "Sketching Slope Fields",
    7.4: "Reasoning Using Slope Fields",
    7.6: "Finding General Solutions Using Separation of Variables",
    7.7: "Finding Particular Solutions Using Initial Conditions and Separation of Variables",
    7.8: "Exponential Models with Differential Equations",
    8.1: "Finding the Average Value of a Function on an Interval",
    8.2: "Connecting Position, Velocity, and Acceleration of Functions Using Integrals",
    8.3: "Using Accumulation Functions and Definite Integrals in Applied Contexts",
    8.4: "Finding the Area Between Curves Expressed as Functions of x",
    8.5: "Finding the Area Between Curves Expressed as Functions of y",
    8.6: "Finding the Area Between Curves That Intersect at More Than Two Points",
    8.7: "Volumes with Cross Sections: Squares and Rectangles",
    8.8: "Volumes with Cross Sections: Triangles and Semicircles",
    8.9: "Volume with Disc Method: Revolving Around the x- or y-Axis",
    "8.10": "Volume with Disc Method: Revolving Around Other Axes",
    8.11: "Volume with Washer Method: Revolving Around the x- or y-Axis",
    8.12: "Volume with Washer Method: Revolving Around Other Axes",
  },
  frqStyle,
  skills,
});
export const { lesson, bank, mix, frq } = kit;

// graph(caption, alt, x window, y window, drawing)
export const graph = (caption, alt, x, y, drawing) => ({
  type: "graph",
  caption,
  alt,
  window: { x, y },
  ...drawing,
});

// A slope field. slope(x, y) gives the slope at each point of the grid, and every segment
// is drawn with the same length on the page. Undefined slopes are left out, and a
// vertical slope can be given as Infinity.
export const slopeField = (caption, alt, slope, x, y, drawing = {}) => {
  const { step = 1, ...rest } = drawing;
  const width = 392 / (x[1] - x[0]);
  const height = ((rest.height || 300) - 40) / (y[1] - y[0]);
  const half = 0.36 * step * Math.min(width, height);
  const round = (value) => Math.round(value * 1000) / 1000;
  const segments = [];
  for (let a = Math.ceil(x[0] / step) * step; a <= x[1]; a += step)
    for (let b = Math.ceil(y[0] / step) * step; b <= y[1]; b += step) {
      const rise = slope(a, b);
      if (Number.isNaN(rise)) continue;
      const angle = Math.atan2(rise * height, width);
      const dx = (half * Math.cos(angle)) / width;
      const dy = (half * Math.sin(angle)) / height;
      segments.push({
        from: [round(a - dx), round(b - dy)],
        to: [round(a + dx), round(b + dy)],
      });
    }
  return graph(caption, alt, x, y, {
    interactive: false,
    ...rest,
    segments: [...segments, ...(rest.segments || [])],
  });
};

export const image = (assetId, alt, caption, look) => ({
  type: "image",
  assetId: `calcab-${assetId}`,
  alt,
  caption,
  ...(look ? { look: { ask: look[0], answer: look[1] } } : {}),
});
