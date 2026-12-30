import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "The derivatives of the inverse trigonometric functions, and how they are derived.",
  minutes: 9,
  learningGoals: [
    "FUN-3.E Calculate derivatives of inverse and inverse trigonometric functions.",
  ],
  bigIdea:
    "The derivatives of the inverse trigonometric functions are algebraic. No trigonometry is left in the answer.",
  context:
    "These functions are inverses, so Topic 3.3 gives their slopes. Implicit differentiation makes the work short.",
  sections: [
    section(
      "derive-arcsine",
      "Start from sin y = x.",
      [
        "arcsin x, also written sin⁻¹ x, is the angle between −π/2 and π/2 whose sine is x.",
        order(
          "Find the derivative of y = arcsin x",
          "Put the steps in order.",
          [
            "Rewrite: sin y = x",
            "Differentiate both sides: cos y · dy/dx = 1",
            "Solve: dy/dx = 1/cos y",
            "Use cos y = √(1 − sin² y) = √(1 − x²)",
            "Result: dy/dx = 1/√(1 − x²)",
          ],
          "The positive square root is correct because cos y ≥ 0 for angles from −π/2 to π/2.",
        ),
        table(
          "The six derivatives",
          ["Function", "Derivative", "Its co- partner"],
          [
            ["arcsin x", "1/√(1 − x²)", "arccos x: the same, with a minus sign"],
            ["arctan x", "1/(1 + x²)", "arccot x: the same, with a minus sign"],
            ["arcsec x", "1/(|x|√(x² − 1))", "arccsc x: the same, with a minus sign"],
          ],
        ),
        "arcsin and arctan appear most often. The minus signs make sense: arcsin x + arccos x = π/2 is constant, so the two derivatives must add to 0.",
      ],
      "(arcsin x)′ = 1/√(1 − x²) and (arctan x)′ = 1/(1 + x²).",
    ),
    section(
      "with-the-chain-rule",
      "Combine them with the chain rule.",
      [
        "When the inside is not just x, square the whole inside and multiply by its derivative. For y = arctan(3x), y′ = 1/(1 + (3x)²) · 3 = 3/(1 + 9x²).",
        graph(
          "The slope of arctan x fades",
          "The curve y = arctan x rises from the asymptote y = −π/2 to the asymptote y = π/2. Its tangent line at x = a gets flatter as a slider moves a away from 0.",
          [-6, 6],
          [-2.5, 2.5],
          {
            ticks: {
              x: 1,
              y: [
                { at: -1.5708, label: "−π/2" },
                { at: 1.5708, label: "π/2" },
              ],
            },
            sliders: [{ name: "a", label: "a", min: -4, max: 4, step: 1, value: 1 }],
            functions: [
              { expr: "atan(x)" },
              { expr: "(x - a)/(1 + a^2) + atan(a)", color: 2, dashed: true },
            ],
            points: [{ at: ["a", "atan(a)"] }],
            asymptotes: [{ y: 1.5708 }, { y: -1.5708 }],
          },
        ),
        "The slope is 1 at x = 0 and 1/2 at x = 1. It approaches 0 as x grows, which matches the horizontal asymptotes.",
        sort(
          "Which derivative is it?",
          "Match each expression with the function that it comes from.",
          ["arcsin", "arctan", "ln"],
          [
            ["1/(1 + x²)", 1, "A sum with a square, and no root."],
            ["1/√(1 − x²)", 0, "A square root of 1 minus a square."],
            [
              "2x/(1 + x²)",
              2,
              "The numerator is the derivative of the denominator, so this is ln(1 + x²).",
            ],
            ["2/√(1 − 4x²)", 0, "This is the derivative of arcsin(2x)."],
          ],
        ),
      ],
      "Square the whole inside, and multiply by its derivative.",
    ),
  ],
  terms: {
    Arcsine: "The inverse of sine on [−π/2, π/2], written arcsin x or sin⁻¹ x.",
    Arctangent: "The inverse of tangent on (−π/2, π/2), written arctan x or tan⁻¹ x.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "You will read these backward in Unit 6",
      body: "An integral such as ∫ 1/(1 + x²) dx looks hard until you recognize the derivative of arctan x. Learning the forms now pays off twice.",
      transferQuestion: "Differentiate y = arcsin(x²).",
      feedback: "y′ = 2x/√(1 − x⁴), because (x²)² = x⁴.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
