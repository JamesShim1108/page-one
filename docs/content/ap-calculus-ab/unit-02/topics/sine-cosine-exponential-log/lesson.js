import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "Four derivatives to memorize, and how to recognize a limit that represents a derivative.",
  minutes: 9,
  learningGoals: [
    "FUN-3.A Calculate derivatives of familiar functions.",
    "LIM-3.A Interpret a limit as a definition of a derivative.",
  ],
  bigIdea:
    "Sine and cosine are each other’s derivatives up to a sign, eˣ is its own derivative, and the derivative of ln x is 1/x.",
  context:
    "The power rule covers a variable raised to a constant. These functions need rules of their own.",
  sections: [
    section(
      "four-derivatives",
      "Four rules to know by heart.",
      [
        table(
          "x is in radians for the trigonometric functions",
          ["f(x)", "f′(x)"],
          [
            ["sin x", "cos x"],
            ["cos x", "−sin x"],
            ["eˣ", "eˣ"],
            ["ln x, for x > 0", "1/x"],
          ],
        ),
        "You can see the first rule on a graph. Where sine rises fastest, at 0, cosine is 1. Where sine levels off, at π/2, cosine is 0.",
        graph(
          "The slope of sin x is the height of cos x",
          "The curve y = sin x with a tangent line at x = a, and the dashed curve y = cos x. A slider moves a. The height of the dashed curve at a equals the slope of the tangent line.",
          [-0.5, 6.8],
          [-2, 2],
          {
            ticks: {
              x: [
                { at: 1.5708, label: "π/2" },
                { at: 3.14159, label: "π" },
                { at: 4.71239, label: "3π/2" },
                { at: 6.28319, label: "2π" },
              ],
              y: 1,
            },
            sliders: [{ name: "a", label: "a", min: 0, max: 6.2, step: 0.1, value: 2.5 }],
            functions: [
              { expr: "sin(x)", label: "sin x", labelAt: 2.4, labelPosition: "ne" },
              {
                expr: "cos(x)",
                color: 4,
                dashed: true,
                label: "cos x",
                labelAt: 5.6,
                labelPosition: "nw",
              },
              { expr: "cos(a)*(x - a) + sin(a)", color: 2 },
            ],
            points: [{ at: ["a", "sin(a)"] }, { at: ["a", "cos(a)"] }],
          },
        ),
        "The minus sign belongs to cosine. Just after 0, cosine falls, so its slope is negative there, and −sin x is negative for 0 < x < π.",
        [
          "The power rule does not apply to eˣ",
          "In x³ the variable is the base. In eˣ the variable is the exponent. The derivative of eˣ is eˣ, not x·eˣ⁻¹.",
        ],
        "Combine these with the rules of Topic 2.6. If f(x) = 3eˣ − 2 cos x + 7, then f′(x) = 3eˣ + 2 sin x.",
        "Log properties can help. Since ln(5x) = ln 5 + ln x and ln 5 is a constant, the derivative of ln(5x) is 1/x.",
        sort(
          "Which rule?",
          "Decide what each function needs.",
          ["Power rule", "Its own rule", "Constant, so the derivative is 0"],
          [
            ["x⁵", 0, "The base is the variable, and the exponent is constant."],
            ["eˣ", 1, "The exponent is the variable."],
            ["e⁵", 2, "There is no variable. It is a number near 148."],
            ["1/x", 0, "This is x⁻¹, with derivative −1/x²."],
            ["ln x", 1, "Its derivative is 1/x."],
            ["ln 5", 2, "This is a number near 1.6."],
          ],
        ),
      ],
      "(sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, and (ln x)′ = 1/x.",
    ),
    section(
      "limits-in-disguise",
      "Recognize a derivative inside a limit.",
      [
        "Consider lim h→0 (sin(π + h) − sin π)/h. You could expand it with an identity, but it already has the form (f(a + h) − f(a))/h, with f(x) = sin x and a = π. Its value is f′(π) = cos π = −1.",
        "The other form of the definition can hide too. lim x→e (ln x − 1)/(x − e) is f′(e) for f(x) = ln x, because ln e = 1. Its value is 1/e.",
        [
          "Three questions to ask",
          "What is f? What is a? Is the number being subtracted really f(a)? If so, the limit is f′(a).",
        ],
      ],
      "If a limit matches the definition, evaluate it with a derivative rule.",
    ),
  ],
  terms: {
    "Natural exponential function": "f(x) = eˣ, the function whose derivative is itself.",
    "Natural logarithm": "f(x) = ln x, the inverse of eˣ, with derivative 1/x for x > 0.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Check that the mode is radians",
      body: "The rule (sin x)′ = cos x is true only when x is in radians. On the calculator sections, set radian mode before you begin.",
      transferQuestion: "Evaluate lim h→0 (e^(2 + h) − e²)/h.",
      feedback: "It is f′(2) for f(x) = eˣ, so its value is e².",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
