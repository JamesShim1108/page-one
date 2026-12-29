import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.12", {
  summary: "Salt dissolves less in salty water. Le Châtelier could have told you.",
  minutes: 6,
  learningGoals: [
    "7.12.A Identify the solubility of a salt, and/or the value of Ksp for the salt, based on the concentration of a common ion already present in solution.",
  ],
  bigIdea:
    "If one of the ions is already there, less of the salt can dissolve. Ksp does not change.",
  context: "This topic puts together the last three: Le Châtelier, Q, and Ksp.",
  sections: [
    section(
      "idea",
      "One of the ions is already there",
      [
        "Put AgCl into pure water, and a little dissolves. Now put it into a solution of NaCl. There is already Cl⁻ in the water, so AgCl(s) ⇌ Ag⁺ + Cl⁻ is pushed to the left. Less AgCl dissolves.",
        "Na⁺ does not matter. Cl⁻ is the common ion, the one that both salts share.",
        sort(
          "Is AgCl less soluble than in pure water?",
          "Look for a common ion.",
          ["Yes", "No"],
          [
            ["In 0.1 M NaCl", 0, "Cl⁻ is the common ion."],
            ["In 0.1 M AgNO₃", 0, "Ag⁺ is the common ion."],
            ["In 0.1 M NaNO₃", 1, "It shares no ion with AgCl."],
            ["In 0.1 M CaCl₂", 0, "It gives 0.2 M Cl⁻, so the effect is even larger."],
          ],
        ),
      ],
      "A shared ion means less dissolves.",
    ),
    section(
      "calculate",
      "How much less?",
      [
        order(
          "Find the molar solubility of AgCl in 0.10 M NaCl. Ksp = 1.8 × 10⁻¹⁰",
          "Put the steps in order.",
          [
            "Let s be the solubility: [Ag⁺] = s and [Cl⁻] = 0.10 + s.",
            "s is tiny, so [Cl⁻] is about 0.10.",
            "Write Ksp: 1.8 × 10⁻¹⁰ = s(0.10).",
            "Solve: s = 1.8 × 10⁻⁹ M.",
          ],
          "In pure water, s is 1.3 × 10⁻⁵ M. The NaCl makes the salt about 7,000 times less soluble.",
        ),
        [
          "Ksp is the same",
          "The solubility changes. The constant does not, because the temperature has not changed.",
        ],
      ],
      "The common ion sets one concentration.",
    ),
  ],
  terms: {
    "Common ion": "An ion that is in the solution already and is also part of the salt.",
    "Common-ion effect":
      "The fall in the solubility of a salt when one of its ions is already in the solution.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Watch the coefficient",
      body: "You dissolve PbI₂ in 0.10 M NaI.",
      transferQuestion: "Write the expression for s in terms of Ksp.",
      feedback:
        "[Pb²⁺] = s and [I⁻] is about 0.10. So Ksp = s(0.10)², and s = Ksp/0.010. The exponent stays, but you do not use 2s here, because nearly all of the I⁻ comes from NaI.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
