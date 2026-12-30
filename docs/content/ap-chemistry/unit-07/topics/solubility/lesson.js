import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.11", {
  summary:
    "How to use the solubility product constant to calculate the solubility of a salt.",
  minutes: 8,
  learningGoals: [
    "7.11.A Calculate the solubility of a salt based on the value of Ksp for the salt.",
  ],
  bigIdea:
    "Ksp is the product of the ion concentrations in a saturated solution. The solid is left out.",
  context:
    "In Unit 4, you memorized a few solubility rules. Behind them is an equilibrium.",
  sections: [
    section(
      "expression",
      "Only the ions count",
      [
        "In a saturated solution of AgCl, solid is at the bottom, and AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) is at equilibrium. The solid is left out, so Ksp = [Ag⁺][Cl⁻].",
        "For CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq), Ksp = [Ca²⁺][F⁻]². The coefficient becomes an exponent, as always.",
        sort(
          "Which expression goes with each salt?",
          "Write the dissolving equation first.",
          ["[M][X]", "[M][X]²", "[M]²[X]"],
          [
            ["BaSO₄", 0, "One ion of each."],
            ["PbI₂", 1, "One Pb²⁺ and two I⁻."],
            ["Ag₂CrO₄", 2, "Two Ag⁺ and one CrO₄²⁻."],
            ["Mg(OH)₂", 1, "One Mg²⁺ and two OH⁻."],
          ],
        ),
      ],
      "Ions multiplied, with their powers.",
    ),
    section(
      "solve",
      "From Ksp to solubility",
      [
        "The molar solubility, s, is the number of moles of the salt that dissolve in 1 L.",
        order(
          "Find the molar solubility of CaF₂. Ksp = 3.9 × 10⁻¹¹",
          "Put the steps in order.",
          [
            "If s mol/L dissolves, then [Ca²⁺] = s and [F⁻] = 2s.",
            "Put these into Ksp: s(2s)² = 4s³.",
            "Solve: s³ = 3.9 × 10⁻¹¹/4 = 9.8 × 10⁻¹².",
            "Take the cube root: s = 2.1 × 10⁻⁴ M.",
          ],
          "The 2 is used twice, once because there are two F⁻ and once as the exponent. Both are right.",
        ),
        "You can also go backward. If 1.3 × 10⁻⁵ mol of AgCl dissolves in 1 L, then Ksp = (1.3 × 10⁻⁵)² = 1.7 × 10⁻¹⁰.",
      ],
      "s for the salt, then the ions.",
    ),
    section(
      "compare",
      "Which one is more soluble?",
      [
        "If two salts give the same number of ions, the one with the larger Ksp is more soluble. If not, you have to calculate s for each.",
        "AgCl has Ksp = 1.8 × 10⁻¹⁰, and CaF₂ has 3.9 × 10⁻¹¹. The Ksp of AgCl is larger. But the solubility of CaF₂, 2.1 × 10⁻⁴ M, is larger than that of AgCl, 1.3 × 10⁻⁵ M.",
        [
          "Will a precipitate form?",
          "Mix two solutions, and find Q with the ion concentrations after mixing. If Q > Ksp, a solid forms. If Q < Ksp, everything stays dissolved.",
        ],
      ],
      "Compare Ksp only for the same type.",
    ),
  ],
  terms: {
    "Solubility product constant":
      "Ksp, the equilibrium constant for a salt that dissolves: the product of its ion concentrations.",
    "Molar solubility": "The number of moles of a salt that dissolve in 1 L of solution.",
    "Saturated solution":
      "A solution that holds as much of a substance as it can, in equilibrium with the solid.",
  },
  connections: [
    {
      type: "Connection",
      title: "The rules from Unit 4",
      body: "All nitrates and sodium salts are soluble. AgCl and BaSO₄ are not.",
      transferQuestion: "What does this say about their Ksp values?",
      feedback:
        "Soluble salts have Ksp values greater than 1, so they dissolve easily. “Insoluble” salts have very small ones, such as 10⁻¹⁰. The rule is a short way to remember which is which.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
