import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "How to approximate a function’s value with a tangent line, and how to determine whether it is an overestimate or an underestimate.",
  minutes: 9,
  learningGoals: [
    "CHA-3.F Approximate a value on a curve using the equation of a tangent line.",
  ],
  bigIdea:
    "Close to the point of tangency, a curve and its tangent line are almost the same. The line is much easier to evaluate.",
  context:
    "Zoom in on a differentiable function and it looks straight. This topic uses that straight line to estimate values that are hard to find by hand.",
  sections: [
    section(
      "the-estimate",
      "Use the tangent line in place of the curve.",
      [
        "The tangent line to f at x = a is L(x) = f(a) + f′(a)(x − a). This function is called the linearization of f at a. For x near a, f(x) ≈ L(x).",
        "Read it as a sentence: start at the value you know, and then add the slope times the distance you move.",
        order(
          "Estimate √9.06 without a calculator",
          "Put the steps in order.",
          [
            "Choose a nearby input with an easy value: a = 9, where √9 = 3",
            "Find the slope there: f′(x) = 1/(2√x), so f′(9) = 1/6",
            "Write the linearization: L(x) = 3 + (1/6)(x − 9)",
            "Substitute: L(9.06) = 3 + (1/6)(0.06) = 3.01",
          ],
          "A calculator gives √9.06 = 3.00998…, so the estimate is off by less than 0.0001.",
        ),
        graph(
          "Move the point of tangency along f(x) = √x",
          "The square root curve with a dashed tangent line that touches it at x = 4. The line stays above the curve on both sides, and the gap grows with distance.",
          [-1, 12],
          [-1, 5],
          {
            ticks: { x: 1, y: 1 },
            sliders: [
              {
                name: "a",
                label: "Point of tangency",
                min: 1,
                max: 9,
                step: 0.5,
                value: 4,
              },
            ],
            functions: [
              { expr: "sqrt(x)", label: "f", labelAt: 10, labelPosition: "se" },
              {
                expr: "sqrt(a) + (x - a)/(2sqrt(a))",
                color: 2,
                dashed: true,
                label: "L",
                labelAt: 1,
                labelPosition: "nw",
              },
            ],
            points: [{ at: ["a", "sqrt(a)"] }],
          },
        ),
      ],
      "L(x) = f(a) + f′(a)(x − a). It works best when x is close to a.",
    ),
    section(
      "high-or-low",
      "Is the estimate too high or too low?",
      [
        "It depends on which side of the curve the tangent line is on. If f″ > 0 near a, the curve bends up and away from the line. The line is below the curve, so the estimate is too low.",
        "If f″ < 0, the curve bends down. The line is above it, so the estimate is too high. This is the case for √x, whose tangent lines all lie above the graph.",
        sort(
          "Too high or too low?",
          "Decide whether the tangent-line estimate is an overestimate or an underestimate.",
          ["Overestimate", "Underestimate"],
          [
            ["f″ > 0 near the point", 1, "The tangent line lies below the curve."],
            ["f″ < 0 near the point", 0, "The tangent line lies above the curve."],
            [
              "Estimating e^0.1 from a = 0",
              1,
              "The second derivative of eˣ is eˣ, which is positive.",
            ],
            [
              "Estimating ln 1.2 from a = 1",
              0,
              "The second derivative of ln x is −1/x², which is negative.",
            ],
          ],
        ),
        [
          "Look at f″ and not at f′",
          "An increasing function can have an estimate that is too high or too low. Only the bending matters.",
        ],
      ],
      "f″ > 0: underestimate. f″ < 0: overestimate.",
    ),
  ],
  terms: {
    Linearization:
      "The tangent line to a function at a point, used to estimate nearby values.",
    "Local linearity":
      "The way a differentiable function looks more and more like a line as you zoom in on a point.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "An estimate with a reason",
      body: "Free-response questions often ask for a tangent-line estimate and then whether it is too high or too low. Name the sign of the second derivative on the interval in your reason.",
      transferQuestion:
        "f(2) = 5, f′(2) = 3, and f″(x) > 0 for all x. Estimate f(2.1) and say if the estimate is too high or too low.",
      feedback:
        "f(2.1) ≈ 5 + 3(0.1) = 5.3. It is an underestimate, because f″ > 0 means that the tangent line lies below the graph.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "albert-linear"],
});
