import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.6", {
  summary:
    "How K changes when an equation is reversed, multiplied, or combined with another.",
  minutes: 6,
  learningGoals: [
    "7.6.A Represent a multistep process with an overall equilibrium expression, using the constituent K expressions for each individual reaction.",
  ],
  bigIdea: "Reverse: invert. Multiply by c: raise to the power c. Add: multiply.",
  context:
    "In Hess’s law, you added reactions and added ΔH. For K, the rules are different.",
  sections: [
    section(
      "rules",
      "Three rules",
      [
        table(
          "What happens to K",
          ["You…", "K becomes…", "ΔH, to compare"],
          [
            ["reverse the equation", "1/K", "changes sign"],
            ["multiply it by 2", "K²", "is doubled"],
            ["add two equations", "K₁ × K₂", "values are added"],
          ],
        ),
        "The reason is in the expression. If you turn the equation around, products and reactants change places, so the fraction is turned over. If you double the coefficients, every exponent is doubled.",
        sort(
          "A ⇌ B has K = 4. What is the new K?",
          "Apply the rules.",
          ["1/4", "16", "2"],
          [
            ["B ⇌ A", 0, "It is reversed."],
            ["2 A ⇌ 2 B", 1, "4² = 16."],
            ["½ A ⇌ ½ B", 2, "√4 = 2."],
            ["Add it to C ⇌ D, with K = 4", 1, "4 × 4 = 16."],
          ],
        ),
      ],
      "Invert, raise, multiply.",
    ),
    section(
      "combine",
      "Build a new equation",
      [
        order(
          "(1) A ⇌ B, K₁ = 5.0. (2) C ⇌ B, K₂ = 0.20. Find K for A ⇌ C",
          "Put the steps in order.",
          [
            "Look at the target. A is on the left, so keep equation 1.",
            "C must be on the right, so reverse equation 2.",
            "The reversed equation, B ⇌ C, has K = 1/0.20 = 5.0.",
            "Add the two equations. B cancels.",
            "Multiply: 5.0 × 5.0 = 25.",
          ],
          "First fix each equation, and then combine the constants.",
        ),
        "The same rules work for Q, because it has the same form.",
        [
          "Do not add K values",
          "ΔH values are added. K values are multiplied. If you mix them up, your answer will look reasonable and be wrong.",
        ],
      ],
      "Add equations, multiply constants.",
    ),
  ],
  terms: {
    "Overall equilibrium constant":
      "The constant for a reaction that is the sum of several steps. It is the product of their constants.",
    Reciprocal:
      "One divided by a number. Reversing a reaction gives the reciprocal of K.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Acids and their partners",
      body: "In Unit 8, you will meet Ka × Kb = Kw.",
      transferQuestion:
        "HA + H₂O ⇌ H₃O⁺ + A⁻ has the constant Ka, and A⁻ + H₂O ⇌ HA + OH⁻ has the constant Kb. Add them. Why is the product Kw?",
      feedback:
        "HA and A⁻ cancel, and what is left is 2 H₂O ⇌ H₃O⁺ + OH⁻. Its constant is Kw. Adding equations multiplies their constants, so Ka × Kb = Kw.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
