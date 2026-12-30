import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "How the derivative of an inverse function is related to the derivative of the original function.",
  minutes: 9,
  learningGoals: [
    "FUN-3.E Calculate derivatives of inverse and inverse trigonometric functions.",
  ],
  bigIdea:
    "An inverse swaps inputs and outputs, so its slope swaps rise and run. The slopes at matching points are reciprocals.",
  context:
    "You can find the derivative of an inverse even when you cannot find a formula for the inverse.",
  sections: [
    section(
      "reciprocal-slopes",
      "Matching points have reciprocal slopes.",
      [
        "If f(a) = b, then f⁻¹(b) = a. The point (a, b) on the graph of f matches (b, a) on the graph of f⁻¹.",
        "To find the slope, differentiate f(f⁻¹(x)) = x with the chain rule: f′(f⁻¹(x)) · (f⁻¹)′(x) = 1. Divide to get (f⁻¹)′(x) = 1/f′(f⁻¹(x)).",
        "In terms of the matching points, (f⁻¹)′(b) = 1/f′(a), where f(a) = b.",
        graph(
          "f(x) = x³ + 1 and its inverse",
          "The graph of f passes through (1, 2) with slope 3. Its inverse, dashed, passes through (2, 1) with slope 1/3. The two are mirror images across the line y = x.",
          [-3, 5],
          [-3, 5],
          {
            height: 432,
            ticks: { x: 1, y: 1 },
            functions: [
              { expr: "x^3 + 1", label: "f", labelAt: 1.45, labelPosition: "nw" },
              {
                expr: "cbrt(x - 1)",
                color: 2,
                dashed: true,
                label: "f⁻¹",
                labelAt: 4.4,
                labelPosition: "s",
              },
              { expr: "x", color: 4, dashed: true },
            ],
            points: [
              { at: [1, 2], label: "slope 3", position: "nw" },
              { at: [2, 1], label: "slope 1/3", position: "se" },
            ],
          },
        ),
      ],
      "(f⁻¹)′(b) = 1/f′(a), where f(a) = b.",
    ),
    section(
      "find-the-match",
      "Find the matching input first.",
      [
        table(
          "Values of f and f′ (practice data)",
          ["x", "1", "2", "3"],
          [
            ["f(x)", "2", "3", "5"],
            ["f′(x)", "4", "6", "7"],
          ],
        ),
        "Let g be the inverse of f. To find g′(3), ask where f equals 3. Since f(2) = 3, g′(3) = 1/f′(2) = 1/6. It is not 1/f′(3).",
        order(
          "Find g′(10) for the inverse g of f(x) = x³ + x",
          "Put the steps in order.",
          [
            "Find the input that gives 10: a³ + a = 10, so a = 2",
            "Differentiate f: f′(x) = 3x² + 1",
            "Evaluate at a = 2: f′(2) = 13",
            "Take the reciprocal: g′(10) = 1/13",
          ],
          "The 10 is an output of f. Use it to find a, and then leave it behind.",
        ),
        "If f′(a) = 0, then (f⁻¹)′(b) does not exist. A horizontal tangent line on f becomes a vertical one on the inverse.",
      ],
      "The number inside g′( ) is an output of f. Find its input before using f′.",
    ),
  ],
  terms: {
    "Inverse function": "The function that undoes f: if f(a) = b, then f⁻¹(b) = a.",
    "Matching points": "The points (a, b) on f and (b, a) on f⁻¹.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "An exponent that is not an exponent",
      body: "f⁻¹(x) is the inverse of f. It is not 1/f(x). The derivative of 1/f(x) comes from the quotient or chain rule and is a different calculation.",
      transferQuestion:
        "f(4) = 7 and f′(4) = −2. What is the slope of the graph of f⁻¹ at (7, 4)?",
      feedback: "1/f′(4) = −1/2.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3", "albert-inverse"],
});
