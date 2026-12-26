import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.7", {
  summary:
    "You know K and what you put into the flask. Now predict what will be in it an hour from now.",
  minutes: 9,
  learningGoals: [
    "7.7.A Identify the concentrations or partial pressures of chemical species at equilibrium based on the initial conditions and the equilibrium constant.",
  ],
  bigIdea: "Compare Q with K for the direction, call the change x, and solve.",
  context: "In Topic 7.4, you found K from the amounts. Now go the other way.",
  sections: [
    section(
      "direction",
      "First, which way?",
      [
        table(
          "Compare Q with K",
          ["If…", "the reaction goes…"],
          [
            ["Q < K", "forward, toward products"],
            ["Q > K", "in reverse, toward reactants"],
            ["Q = K", "nowhere: it is at equilibrium"],
          ],
        ),
        sort(
          "K = 10. Which way will it go?",
          "Compare Q with K.",
          ["Forward", "Reverse", "At equilibrium"],
          [
            ["Q = 2", 0, "There is too little product."],
            ["Q = 300", 1, "There is too much product."],
            ["Q = 10", 2, "Q = K."],
            ["Only reactants are present.", 0, "Q = 0."],
          ],
        ),
      ],
      "Q moves toward K.",
    ),
    section(
      "solve",
      "Call the change x",
      [
        order(
          "H₂ + I₂ ⇌ 2 HI has K = 49. Start with 1.00 M H₂ and 1.00 M I₂. Find [HI]",
          "Put the steps in order.",
          [
            "Write the equilibrium row: 1.00 − x, 1.00 − x, and 2x.",
            "Put it into K: (2x)²/(1.00 − x)² = 49.",
            "Take the square root: 2x/(1.00 − x) = 7.0.",
            "Solve: x = 7.0/9.0 = 0.78.",
            "Answer: [HI] = 2x = 1.56 M.",
          ],
          "Check: (1.56)²/(0.22)² is about 50.",
        ),
      ],
      "Table, expression, solve.",
    ),
    section(
      "small",
      "When K is tiny",
      [
        "If K is very small, hardly anything reacts. Then the starting concentration minus x is almost the same as the starting concentration.",
        "Take AB ⇌ A + B, with K = 4.0 × 10⁻⁹ and 0.10 M AB. The exact equation is x²/(0.10 − x) = 4.0 × 10⁻⁹. Leave out the small x: x²/0.10 = 4.0 × 10⁻⁹, so x = 2.0 × 10⁻⁵ M. This is far smaller than 0.10, so the shortcut was fair.",
        [
          "Never drop the x that stands alone",
          "You may drop x only where it is added to or subtracted from a much larger number. The x² on top has to stay.",
        ],
      ],
      "Tiny K: ignore the small x.",
    ),
  ],
  terms: {
    "Small-x approximation":
      "Treating a starting concentration as unchanged because K is very small.",
    "Initial conditions":
      "The concentrations or pressures at the start, before any net reaction.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Always check your answer",
      body: "Put your final concentrations back into the expression.",
      transferQuestion:
        "For A ⇌ B with K = 3.0 and 0.80 M A at the start, a student finds 0.20 M A and 0.60 M B. Is this right?",
      feedback:
        "Yes. 0.60/0.20 = 3.0, and 0.20 + 0.60 = 0.80, so both K and the total amount fit.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
