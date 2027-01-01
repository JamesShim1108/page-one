import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.12", {
  summary:
    "How to integrate with linear partial fractions. This topic is on the BC Exam only.",
  minutes: 12,
  learningGoals: [
    "FUN-6.F.a Determine indefinite integrals that require linear partial fractions.",
    "FUN-6.F.b Evaluate definite integrals that require linear partial fractions.",
  ],
  bigIdea:
    "Adding fractions gives one complicated fraction. Partial fractions runs that backward, and each simple piece becomes a logarithm.",
  context:
    "You will need this method again in Unit 7. The equation for logistic growth, which describes how a population levels off, is solved with it.",
  sections: [
    section(
      "split",
      "Undo a common denominator.",
      [
        "Start with something you can check: 2/(x − 1) + 3/(x + 1) = (2(x + 1) + 3(x − 1))/((x − 1)(x + 1)) = (5x − 1)/((x − 1)(x + 1)).",
        "The right side is hard to integrate. The left side is easy: 2 ln|x − 1| + 3 ln|x + 1| + C. So the goal is to get from the right side to the left side.",
        order(
          "Split (5x − 1)/((x − 1)(x + 1))",
          "Put the steps in order.",
          [
            "Write one fraction for each factor: A/(x − 1) + B/(x + 1).",
            "Multiply by the whole bottom: 5x − 1 = A(x + 1) + B(x − 1).",
            "Let x = 1, which removes B: 4 = 2A, so A = 2.",
            "Let x = −1, which removes A: −6 = −2B, so B = 3.",
            "Write the result: 2/(x − 1) + 3/(x + 1).",
          ],
          "You need the equation without fractions before you can put in values of x.",
        ),
        "Choose the values of x that make a factor 0. Each one leaves a single unknown.",
      ],
      "One linear factor, one fraction with a constant on top.",
    ),
    section(
      "integrate",
      "Each piece becomes a logarithm.",
      [
        "Find ∫ 6/(x² − 9) dx. The bottom factors as (x − 3)(x + 3), so 6 = A(x + 3) + B(x − 3). Let x = 3, and 6 = 6A, so A = 1. Let x = −3, and 6 = −6B, so B = −1.",
        "The integral is ln|x − 3| − ln|x + 3| + C, which you can also write as ln|(x − 3)/(x + 3)| + C.",
        [
          "A factor such as 2x + 1 or 10 − x",
          "Integrating 1/(2x + 1) gives (1/2) ln|2x + 1|, and integrating 1/(10 − x) gives −ln|10 − x|. Divide by the coefficient of x, including its sign.",
        ],
      ],
      "∫ A/(x − r) dx = A ln|x − r| + C.",
    ),
    section(
      "when",
      "Check two things before you split.",
      [
        "First, the degree of the top has to be less than the degree of the bottom. If it is not, do long division first, and then split what is left.",
        "Second, look for a substitution. If the top is the derivative of the bottom, the integral is a single logarithm.",
        table(
          "On the AP Exam",
          ["Bottom", "Method"],
          [
            ["(x − 2)(x + 5)", "Partial fractions, with two constants"],
            ["x(x − 1)(x + 4)", "Partial fractions, with three constants"],
            ["x² + 4", "Arctangent form, because it does not factor"],
            ["(x + 3)²", "Power rule with u = x + 3"],
          ],
        ),
        "The exam uses only linear factors that do not repeat, so you will not need the harder forms that some textbooks include.",
        sort(
          "Ready to split?",
          "Decide what each integrand needs first.",
          ["Split it now", "Divide first", "Another method is better"],
          [
            [
              "1/(x² − 5x + 6)",
              0,
              "The bottom is (x − 2)(x − 3), and the top is smaller.",
            ],
            ["(x² + 2)/(x² − 1)", 1, "The degrees are equal."],
            ["(2x − 5)/(x² − 5x + 6)", 2, "The top is the derivative of the bottom."],
            ["(x + 4)/(x(x + 1))", 0, "The bottom is already factored."],
            ["1/(x² + 1)", 2, "This is the derivative of arctan x."],
          ],
        ),
      ],
      "Smaller degree on top, different linear factors on the bottom, and no substitution in sight.",
    ),
  ],
  terms: {
    "Partial fractions":
      "Simpler fractions that add up to a given rational function, such as 2/(x − 1) + 3/(x + 1).",
    "Linear factor": "A factor of the form ax + b, such as x − 3 or 2x + 1.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Logistic growth in Unit 7",
      body: "For a population P with a limit of 10, you will need ∫ 1/(P(10 − P)) dP. It splits into (1/10)(1/P + 1/(10 − P)). The second piece has −P, so its logarithm gets a minus sign.",
      transferQuestion: "Split 1/(x(x + 1)) into partial fractions.",
      feedback:
        "1 = A(x + 1) + Bx. Let x = 0, and A = 1. Let x = −1, and B = −1. So it is 1/x − 1/(x + 1).",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6bc"],
});
