import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "How the fundamental theorem of calculus relates accumulation functions to derivatives.",
  minutes: 12,
  learningGoals: ["FUN-5.A Represent accumulation functions using definite integrals."],
  bigIdea:
    "If g(x) is the area collected under f up to x, then g grows at the rate f(x). So g′ = f.",
  context:
    "Derivatives came from slopes and integrals came from areas. They look unrelated. The Fundamental Theorem of Calculus says that each one undoes the other.",
  sections: [
    section(
      "area-function",
      "Let the right end move, and the area becomes a function.",
      [
        "Fix a starting point a. For each x, let g(x) be the integral of f from a to x: g(x) = ∫[a, x] f(t) dt. The answer depends on where you stop, so g is a function of x.",
        "The letter t inside is only a placeholder. The x is already in use as the place where the area stops.",
        graph(
          "The height of the dashed curve is the shaded area",
          "The line f(t) = 2 − t, and the dashed curve g(x) = 2x − x²/2. The region between the line and the axis is shaded from 0 to x. A point on the dashed curve has a height equal to the net shaded area.",
          [-0.4, 4.6],
          [-2.5, 3],
          {
            ticks: { x: 1, y: 1 },
            axisLabels: { x: "x", y: "" },
            sliders: [
              { name: "b", label: "Right end", min: 0.25, max: 4, step: 0.25, value: 1 },
            ],
            regions: [
              { expr: "2 - x", from: 0, to: "(b + 2 - abs(b - 2)) / 2" },
              { expr: "2 - x", from: 2, to: "(b + 2 + abs(b - 2)) / 2", color: 3 },
            ],
            functions: [
              { expr: "2 - x", domain: [0, 4], label: "f", labelAt: 0.35 },
              {
                expr: "2x - x^2/2",
                domain: [0, 4],
                dashed: true,
                color: 2,
                label: "g",
                labelAt: 3.4,
              },
            ],
            points: [
              { at: ["b", "2b - b^2/2"], label: "g = {2b - b^2/2}", position: "n" },
            ],
          },
        ),
        "Watch the dashed curve as you move the slider. While f is above the axis, g rises. At x = 2, where f = 0, g is level. After that f is negative, and g falls.",
      ],
      "g(x) = ∫[a, x] f(t) dt is the net area from a to x.",
    ),
    section(
      "the-theorem",
      "The area grows as fast as the graph is high.",
      [
        "Move the right end from x to x + h, where h is tiny. The new strip has width h and a height of about f(x), so the area grows by about f(x) · h. Divide by h, and the rate of growth is f(x).",
        [
          "Fundamental Theorem of Calculus, Part 1",
          "If f is continuous on an interval that contains a, then the derivative of ∫[a, x] f(t) dt with respect to x is f(x).",
        ],
        "So if g(x) = ∫[3, x] √(1 + t⁴) dt, then g′(x) = √(1 + x⁴). You do not have to find the integral. You replace t with x.",
        "The starting point 3 does not appear in the derivative. Starting somewhere else only adds or removes a fixed amount of area, and the derivative of a constant is 0.",
      ],
      "d/dx ∫[a, x] f(t) dt = f(x).",
    ),
    section(
      "chain",
      "If the upper limit is a function, use the chain rule.",
      [
        "Let h(x) = ∫[1, x²] cos t dt. This is g(x²), where g(u) = ∫[1, u] cos t dt. By the chain rule, h′(x) = g′(x²) · 2x = cos(x²) · 2x.",
        "If the variable is in the lower limit, switch the limits first. Switching them changes the sign: ∫[x, 5] f(t) dt = −∫[5, x] f(t) dt. So its derivative is −f(x).",
        table(
          "Three cases",
          ["Function", "Derivative"],
          [
            ["∫[a, x] f(t) dt", "f(x)"],
            ["∫[a, u(x)] f(t) dt", "f(u(x)) · u′(x)"],
            ["∫[x, a] f(t) dt", "−f(x)"],
          ],
        ),
        sort(
          "Do you need an extra factor?",
          "Think about the derivative of each function.",
          ["Just replace t with x", "Also multiply by something", "Change the sign"],
          [
            ["∫[2, x] sin(t²) dt", 0, "The derivative is sin(x²)."],
            [
              "∫[2, 3x] sin(t²) dt",
              1,
              "The derivative is sin(9x²) · 3, because the derivative of 3x is 3.",
            ],
            ["∫[x, 2] sin(t²) dt", 2, "The derivative is −sin(x²)."],
            ["∫[−7, x] sin(t²) dt", 0, "A different constant changes nothing."],
          ],
        ),
      ],
      "Put the upper limit into f, and then multiply by the derivative of the upper limit.",
    ),
  ],
  terms: {
    "Accumulation function":
      "A function such as g(x) = ∫[a, x] f(t) dt, whose value is the net area under f from a to x.",
    "Fundamental Theorem of Calculus, Part 1":
      "If f is continuous, the derivative of ∫[a, x] f(t) dt is f(x).",
    "Dummy variable":
      "The letter inside an integral, such as t. It can be replaced by any unused letter without changing the value.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The factor that people forget",
      body: "When the upper limit is x², 3x, or sin x, the derivative of that limit has to appear in the answer. Leaving it out is one of the most common mistakes on this topic.",
      transferQuestion: "What is the derivative of ∫[0, x³] eᵗ dt?",
      feedback:
        "It is e^(x³) · 3x². Put x³ in for t, and multiply by the derivative of x³.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
