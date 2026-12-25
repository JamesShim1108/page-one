import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.10", {
  summary:
    "The derivatives of tangent, cotangent, secant, and cosecant, and where they come from.",
  minutes: 8,
  learningGoals: [
    "FUN-3.B Calculate derivatives of products and quotients of differentiable functions.",
  ],
  bigIdea:
    "Rewrite the other four trigonometric functions with sine and cosine, and the quotient rule does the rest.",
  context:
    "You know the derivatives of sine and cosine, and you know the quotient rule. This topic puts them together.",
  sections: [
    section(
      "derive-them",
      "Rewrite, then use the quotient rule.",
      [
        "Tangent is sin x/cos x, cotangent is cos x/sin x, secant is 1/cos x, and cosecant is 1/sin x.",
        order(
          "Find the derivative of tan x",
          "Put the steps in order.",
          [
            "Rewrite: tan x = sin x/cos x",
            "Quotient rule: (cos x · cos x − sin x · (−sin x))/cos² x",
            "Simplify: (cos² x + sin² x)/cos² x",
            "Use cos² x + sin² x = 1: 1/cos² x",
            "Rewrite: sec² x",
          ],
          "The derivative of cosine brings a minus sign, which turns the subtraction into addition.",
        ),
        table(
          "The other four derivatives",
          ["f(x)", "f′(x)"],
          [
            ["tan x", "sec² x"],
            ["cot x", "−csc² x"],
            ["sec x", "sec x tan x"],
            ["csc x", "−csc x cot x"],
          ],
        ),
        [
          "The co- functions are negative",
          "Cosine, cotangent, and cosecant all have a minus sign in their derivatives. The pairs also match: change tan to cot and sec to csc, and add the minus sign.",
        ],
        sort(
          "Positive or negative form?",
          "Does the derivative formula begin with a minus sign?",
          ["No minus sign", "Minus sign"],
          [
            ["sec x", 0, "(sec x)′ = sec x tan x."],
            ["cot x", 1, "(cot x)′ = −csc² x."],
            ["tan x", 0, "(tan x)′ = sec² x."],
            ["csc x", 1, "(csc x)′ = −csc x cot x."],
            ["cos x", 1, "(cos x)′ = −sin x."],
          ],
        ),
      ],
      "tan → sec², cot → −csc², sec → sec tan, csc → −csc cot.",
    ),
    section(
      "use-them",
      "Evaluate and combine.",
      [
        "To evaluate, return to sine and cosine if you need to. For f(x) = sec x, f′(π/3) = sec(π/3) tan(π/3) = 2√3, because cos(π/3) = 1/2 and tan(π/3) = √3.",
        graph(
          "The slope of tan x is never less than 1",
          "One branch of y = tan x between vertical asymptotes at −π/2 and π/2, with its tangent line at x = 0, which has slope 1.",
          [-1.8, 1.8],
          [-5, 5],
          {
            ticks: {
              x: [
                { at: -1.5708, label: "−π/2" },
                { at: 1.5708, label: "π/2" },
              ],
              y: 1,
            },
            functions: [
              {
                expr: "tan(x)",
                domain: [-1.5, 1.5],
                label: "tan x",
                labelAt: 1.15,
                labelPosition: "nw",
              },
              { expr: "x", color: 2, dashed: true },
            ],
            asymptotes: [{ x: -1.5708 }, { x: 1.5708 }],
          },
        ),
        "Since cos² x is at most 1, sec² x = 1/cos² x is at least 1. So tangent rises everywhere it is defined.",
        "These rules combine with the others. By the product rule, the derivative of x tan x is tan x + x sec² x.",
      ],
      "Convert to sine and cosine when a value is unfamiliar.",
    ),
  ],
  terms: {
    Secant: "sec x = 1/cos x.",
    Cosecant: "csc x = 1/sin x.",
    Cotangent: "cot x = cos x/sin x.",
  },
  connections: [
    {
      type: "Study tip",
      title: "Know them, and know how to rebuild them",
      body: "The AP Exam gives no formula sheet. Practice recalling the table, and practice deriving one line of it, so that a gap in memory costs you thirty seconds and not the question.",
      transferQuestion: "Derive the derivative of sec x from 1/cos x.",
      feedback:
        "(0 · cos x − 1 · (−sin x))/cos² x = sin x/cos² x = (1/cos x)(sin x/cos x) = sec x tan x.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
