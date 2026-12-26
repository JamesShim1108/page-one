import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("7.5", {
  summary:
    "Is K huge or tiny? You can see how a reaction ends without calculating anything.",
  minutes: 4,
  learningGoals: [
    "7.5.A Explain the relationship between very large or very small values of K and the relative concentrations of chemical species at equilibrium.",
  ],
  bigIdea: "Large K: mostly products. Small K: mostly reactants.",
  context: "K is a fraction with products on top, so its size tells a story.",
  sections: [
    section(
      "read",
      "Read the size",
      [
        table(
          "What K tells you",
          ["K", "At equilibrium"],
          [
            ["much larger than 1, such as 10¹⁰", "almost only products"],
            ["near 1", "a good amount of both"],
            ["much smaller than 1, such as 10⁻¹⁰", "almost only reactants"],
          ],
        ),
        sort(
          "What will you find at equilibrium?",
          "Look at K.",
          ["Mostly products", "A mixture", "Mostly reactants"],
          [
            [
              "2 H₂ + O₂ ⇌ 2 H₂O, K ≈ 10⁸⁰ at 25°C",
              0,
              "It goes practically to completion.",
            ],
            [
              "N₂ + O₂ ⇌ 2 NO, K ≈ 10⁻³⁰ at 25°C",
              2,
              "This is why the air does not turn into NO.",
            ],
            ["A ⇌ B, K = 1.5", 1, "There are 3 B for every 2 A."],
            ["HF ⇌ H⁺ + F⁻, K = 7 × 10⁻⁴", 2, "HF is a weak acid."],
          ],
        ),
      ],
      "Products are on top.",
    ),
    section(
      "not-speed",
      "What K does not tell you",
      [
        "K says how far a reaction goes and not how fast. H₂ and O₂ have an enormous K, but a mixture of them can wait for years at room temperature. It needs a spark to get over its activation energy.",
        [
          "A large K lets you use a single arrow",
          "When K is very large, we write → and treat the reaction as complete. That is what you did in all of Unit 4.",
        ],
      ],
      "How far, not how fast.",
    ),
  ],
  terms: {
    "Goes to completion":
      "To react until almost no limiting reactant is left. Such a reaction has a very large K.",
    "Extent of reaction": "How far a reaction has gone from reactants toward products.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use it to check your work",
      body: "You calculate K = 3 × 10⁻⁵ for a reaction, and your equilibrium table shows almost no reactant left.",
      transferQuestion: "What does this tell you?",
      feedback:
        "One of them is wrong. A small K means that most of the reactant is still there. You may have turned the expression upside down.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
