import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary: "What you get when you differentiate a derivative, and how to write it.",
  minutes: 8,
  learningGoals: ["FUN-3.F Determine higher order derivatives of a function."],
  bigIdea:
    "The derivative of f′ is f″, which tells you how the slope is changing. You can keep going as long as derivatives exist.",
  context:
    "A derivative is a function, so it has a derivative of its own. Units 4 and 5 use the second derivative for acceleration and for the bend of a graph.",
  sections: [
    section(
      "repeat",
      "Differentiate again.",
      [
        table(
          "Notation for y = f(x)",
          ["Order", "Prime notation", "Leibniz notation"],
          [
            ["First", "f′(x) or y′", "dy/dx"],
            ["Second", "f″(x) or y″", "d²y/dx²"],
            ["Third", "f‴(x) or y‴", "d³y/dx³"],
            ["nth", "f⁽ⁿ⁾(x)", "dⁿy/dxⁿ"],
          ],
        ),
        "For f(x) = x⁴ − 3x², f′(x) = 4x³ − 6x and f″(x) = 12x² − 6. Each derivative comes from the one before it.",
        "The parentheses in f⁽⁴⁾(x) mean the fourth derivative. Without them, f⁴(x) would mean a power.",
        graph(
          "f″ tells how the slope changes",
          "The curve y = x³ − 3x with its tangent line at x = a. A slider moves a from −1.5 to 1.5. The slope falls until x = 0 and then rises.",
          [-3, 3],
          [-5, 5],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              { name: "a", label: "a", min: -1.5, max: 1.5, step: 0.5, value: -1 },
            ],
            functions: [
              { expr: "x^3 - 3x" },
              { expr: "(3*a^2 - 3)*(x - a) + a^3 - 3*a", color: 2, dashed: true },
            ],
            points: [
              {
                at: ["a", "a^3 - 3*a"],
                label: "slope {3*a^2 - 3}, f″ = {6*a}",
                position: "ne",
              },
            ],
          },
        ),
        "Move a from left to right. While f″ is negative, the slope decreases. Once f″ is positive, the slope increases.",
        "Some functions repeat. The derivatives of sin x are cos x, −sin x, −cos x, and sin x again. To find the 25th derivative, divide 25 by 4. The remainder is 1, so it is cos x.",
      ],
      "f″ is the rate of change of the slope.",
    ),
    section(
      "implicit-second-derivative",
      "Second derivatives of implicit curves.",
      [
        "For x² + y² = 25 you found dy/dx = −x/y. To find d²y/dx², differentiate again. When dy/dx appears on the right, replace it with −x/y.",
        order(
          "Find d²y/dx² for x² + y² = 25",
          "Put the steps in order.",
          [
            "Start from dy/dx = −x/y",
            "Quotient rule: d²y/dx² = −(1 · y − x · dy/dx)/y²",
            "Substitute dy/dx = −x/y: −(y + x²/y)/y²",
            "Multiply top and bottom by y: −(y² + x²)/y³",
            "Use x² + y² = 25: −25/y³",
          ],
          "The last step uses the equation of the curve. It is a useful way to simplify.",
        ),
        "On the upper half of the circle y > 0, so the second derivative is negative and the slope keeps decreasing from left to right. That matches the picture.",
      ],
      "Differentiate dy/dx, and then replace dy/dx with its expression in x and y.",
    ),
  ],
  terms: {
    "Second derivative":
      "The derivative of the first derivative, written f″(x) or d²y/dx².",
    "Higher-order derivative":
      "Any derivative after the first, found by differentiating repeatedly.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Units of a second derivative",
      body: "If s(t) is in meters and t is in seconds, s′(t) is in meters per second and s″(t) is in meters per second per second. Each derivative divides by the input unit again.",
      transferQuestion: "Find f″(x) for f(x) = x·eˣ.",
      feedback: "f′(x) = eˣ + x·eˣ. f″(x) = eˣ + eˣ + x·eˣ = eˣ(x + 2).",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
