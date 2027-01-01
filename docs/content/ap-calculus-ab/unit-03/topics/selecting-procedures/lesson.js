import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "How to select a differentiation procedure, and how to simplify before differentiating.",
  minutes: 8,
  learningGoals: [
    "Practice 1.C Identify an appropriate mathematical rule or procedure based on the classification of a given expression.",
  ],
  bigIdea:
    "Find the last operation that you would do to evaluate the function. That operation tells you which rule to use first.",
  context:
    "You know every differentiation rule that the course uses. The skill now is choosing among them.",
  sections: [
    section(
      "read-the-structure",
      "Ask what happens last.",
      [
        "Imagine evaluating the function at a number. The last operation that you perform is the outermost one.",
        table(
          "The last operation picks the first rule",
          ["Last operation", "First rule", "Example"],
          [
            ["Add or subtract", "Sum rule", "x³ + sin x"],
            ["Multiply", "Product rule", "x²·e^(3x)"],
            ["Divide", "Quotient rule", "sin x/(1 + cos x)"],
            ["Apply an outer function", "Chain rule", "cos(x² + 1)"],
            ["None: x and y are mixed", "Implicit differentiation", "x³ + y³ = 6xy"],
          ],
        ),
        sort(
          "Which rule comes first?",
          "Choose the first rule for each function.",
          ["Product", "Quotient", "Chain", "Implicit"],
          [
            [
              "y = x²·e^(3x)",
              0,
              "The last step is to multiply x² by e^(3x). The chain rule comes later, for e^(3x).",
            ],
            [
              "y = (x²·e^x)⁴",
              2,
              "The last step is to raise to the fourth power. The product is inside.",
            ],
            ["y = tan x/(x² + 1)", 1, "The last step is to divide."],
            ["y = ln(x·sin x)", 2, "The last step is the log. The product is inside."],
            ["x·e^y = y + 2", 3, "The equation is not solved for y."],
          ],
        ),
      ],
      "Work from the outside in. The last operation decides the first rule.",
    ),
    section(
      "simplify-first",
      "Look for a shorter path.",
      [
        "A little algebra first can save a lot of calculus.",
        table(
          "Rewrite before you differentiate",
          ["Given", "Rewrite as", "What you avoid"],
          [
            ["(x³ − 5x)/√x", "x^(5/2) − 5x^(1/2)", "The quotient rule"],
            ["ln((x² + 1)/x³)", "ln(x² + 1) − 3 ln x", "A quotient inside a chain"],
            ["(sin² x + cos² x)·x", "x", "The product and chain rules"],
          ],
        ),
        order(
          "Differentiate y = x²·e^(3x)",
          "Put the steps in order.",
          [
            "Last operation is a product, so set f = x² and g = e^(3x)",
            "f′ = 2x",
            "g′ = 3e^(3x), by the chain rule",
            "y′ = 2x·e^(3x) + 3x²·e^(3x)",
            "Factor if it helps: y′ = x·e^(3x)(2 + 3x)",
          ],
          "The product rule is the outer step, and the chain rule is used inside it.",
        ),
      ],
      "Rewrite when it removes a rule. Otherwise, go ahead and differentiate.",
    ),
  ],
  terms: {
    "Outermost operation": "The operation done last when you evaluate an expression.",
    "Logarithm properties":
      "ln(ab) = ln a + ln b, ln(a/b) = ln a − ln b, and ln(aⁿ) = n ln a, useful for simplifying before you differentiate.",
  },
  connections: [
    {
      type: "Study tip",
      title: "Practice choosing, not only computing",
      body: "On an exam, nothing tells you which section a problem came from. Take ten mixed problems and write only the name of the first rule for each. Then work out the ones that you were unsure about.",
      transferQuestion: "What is the first rule for y = sin²(5x)?",
      feedback:
        "The chain rule. The last operation is squaring. You will use the chain rule again for sin(5x).",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
