import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.14", {
  summary: "A short list of questions to ask before you start an integral.",
  minutes: 10,
  learningGoals: [
    "FUN-6.D.a Determine indefinite integrals that require substitution or rearrangement into equivalent forms.",
    "FUN-6.D.b Evaluate definite integrals that require substitution or rearrangement into equivalent forms.",
  ],
  bigIdea:
    "On an exam, nobody tells you which method to use. Spend a few seconds looking at the structure before you write anything.",
  context:
    "In each earlier topic, you knew which method was coming. Mixed practice feels harder because you have to choose, and that is the skill the exam tests.",
  sections: [
    section(
      "questions",
      "Ask the easy questions first.",
      [
        order(
          "A good order",
          "Put these questions in the order that saves the most work.",
          [
            "Is it already on the list of basic antiderivatives?",
            "Can I expand, split, or simplify it into basic pieces?",
            "Is there an inside function with its derivative beside it?",
            "Is it a fraction whose top is at least as big as its bottom?",
            "Is the bottom a quadratic that I can write as a square plus a number?",
          ],
          "Each question takes a little more work than the one before it.",
        ),
        table(
          "What you see and what to try",
          ["What you see", "Try", "Example"],
          [
            ["a sum of basic functions", "the basic rules", "3x² + cos x"],
            ["a product or power of short sums", "expanding", "(x + 1)²"],
            ["one term on the bottom", "splitting the fraction", "(x² + 1)/x"],
            ["the derivative of an inside function", "substitution", "x e^(x²)"],
            ["degree of top ≥ degree of bottom", "long division", "x²/(x + 1)"],
            ["constant over a quadratic", "completing the square", "1/(x² + 2x + 5)"],
          ],
        ),
      ],
      "Basic rule → rewrite → substitute → divide → complete the square.",
    ),
    section(
      "lookalikes",
      "A small change can need a different method.",
      [
        "These three have the same bottom, and each one needs its own method.",
        "∫ x/(x² + 4) dx is a substitution, because the top is half of the derivative of the bottom. The answer is (1/2) ln(x² + 4) + C.",
        "∫ 1/(x² + 4) dx has no x on top. It matches the arctangent form with a = 2. The answer is (1/2) arctan(x/2) + C.",
        "∫ x²/(x² + 4) dx has equal degrees, so divide. It becomes ∫ (1 − 4/(x² + 4)) dx = x − 2 arctan(x/2) + C.",
        sort(
          "Same family, different method",
          "Choose the first move for each integrand.",
          ["Substitute", "Rewrite with algebra", "Use a basic rule"],
          [
            ["sec² x", 2, "It is the derivative of tan x."],
            ["x sec²(x²)", 0, "Let u = x²."],
            ["(sec x + 1)²", 1, "Expand it. It has sec² x, 2 sec x, and 1 in it."],
            ["1/(1 + x²)", 2, "It is the derivative of arctan x."],
            ["x³/(1 + x⁴)", 0, "Let u = 1 + x⁴."],
            ["(1 + x)/x²", 1, "Split it into 1/x² + 1/x."],
          ],
        ),
      ],
      "Before you choose, look at what is on top.",
    ),
    section(
      "identities",
      "Trigonometric identities are also algebra.",
      [
        "tan² x is not on the list of basic antiderivatives. But tan² x = sec² x − 1, and both pieces are on the list. So ∫ tan² x dx = tan x − x + C.",
        "Sometimes one fraction holds two problems. Split (2x + 3)/(x² + 1) into 2x/(x² + 1) + 3/(x² + 1). The first piece is a substitution, and the second is an arctangent.",
        [
          "If you are stuck",
          "Try something for a minute. If the integral gets longer instead of shorter, go back and ask the questions again. You can check any answer by taking its derivative.",
        ],
      ],
      "Split, expand, or use an identity until each piece looks familiar.",
    ),
  ],
  terms: {
    "Trigonometric identity":
      "An equation between trigonometric expressions that is true for every input, such as tan² x = sec² x − 1.",
    "Equivalent form":
      "The same function written another way, such as sec² x − 1 for tan² x.",
  },
  connections: [
    {
      type: "Study skill",
      title: "Mix the problems",
      body: "Doing ten substitutions in a row trains you to do substitution. It does not train you to notice when you need it. Practice with a mixed set, and name the method before you solve.",
      transferQuestion: "What would you do first with ∫ (eˣ + 1)² dx?",
      feedback:
        "Expand it to e^(2x) + 2eˣ + 1. The answer is e^(2x)/2 + 2eˣ + x + C. Substituting u = eˣ + 1 fails, because there is no separate factor of eˣ.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
