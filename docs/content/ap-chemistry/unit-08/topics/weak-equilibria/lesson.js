import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.3", {
  summary:
    "In a bottle of vinegar, about 1 molecule in 200 has given up its proton. Ka tells you how many.",
  minutes: 10,
  learningGoals: [
    "8.3.A Explain the relationship among pH, pOH, and concentrations of all species in a solution of a monoprotic weak acid or weak base.",
  ],
  bigIdea:
    "For a weak acid, [H₃O⁺] ≈ √(Ka × C). For a weak base, find [OH⁻] in the same way with Kb.",
  context:
    "Weak acids are an equilibrium problem with a tiny K. You solved one in Topic 7.7.",
  sections: [
    section(
      "ka",
      "Most of it stays whole",
      [
        "A weak acid is at equilibrium: HA(aq) + H₂O(l) ⇌ H₃O⁺(aq) + A⁻(aq), and Ka = [H₃O⁺][A⁻]/[HA]. The larger Ka is, the stronger the acid. Because Ka is small, we often use pKa = −log Ka. A smaller pKa means a stronger acid.",
        order(
          "Find the pH of 0.10 M acetic acid. Ka = 1.8 × 10⁻⁵",
          "Put the steps in order.",
          [
            "Let x = [H₃O⁺] = [A⁻], so [HA] = 0.10 − x.",
            "x is small, so x²/0.10 = 1.8 × 10⁻⁵.",
            "x² = 1.8 × 10⁻⁶, so x = 1.3 × 10⁻³ M.",
            "pH = −log(1.3 × 10⁻³) = 2.87.",
          ],
          "0.10 M HCl has a pH of 1.00. The weak acid makes about 75 times less H₃O⁺.",
        ),
      ],
      "x² over C equals Ka.",
    ),
    section(
      "kb",
      "Weak bases take a proton from water",
      [
        "Ammonia is a weak base: NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq), and Kb = [NH₄⁺][OH⁻]/[NH₃] = 1.8 × 10⁻⁵. Solve for x in the same way, but now x is [OH⁻]. Find pOH, and then pH.",
        "An acid and its conjugate base are linked: Ka × Kb = Kw. So the stronger an acid is, the weaker is its conjugate base. In logarithms, pKa + pKb = 14 at 25°C.",
        sort(
          "What do you find first?",
          "Each solution is 0.10 M.",
          ["[H₃O⁺]", "[OH⁻]"],
          [
            ["HF, a weak acid", 0, "Use Ka."],
            ["NH₃, a weak base", 1, "Use Kb."],
            [
              "NaF, which gives F⁻, the conjugate base of HF",
              1,
              "F⁻ takes a proton from water. Kb = Kw/Ka.",
            ],
            [
              "NH₄Cl, which gives NH₄⁺, the conjugate acid of NH₃",
              0,
              "NH₄⁺ gives a proton to water.",
            ],
          ],
        ),
      ],
      "Acid: Ka and H₃O⁺. Base: Kb and OH⁻.",
    ),
    section(
      "percent",
      "What percent has ionized?",
      [
        "Percent ionization = [H₃O⁺]/(starting concentration) × 100. For 0.10 M acetic acid, it is 1.3 × 10⁻³/0.10 × 100 = 1.3%.",
        "Dilute the acid, and a larger percent ionizes. Dilution favors the side with more dissolved particles. But [H₃O⁺] still falls, because there is less acid in each liter.",
        [
          "Weak and dilute are different words",
          "Weak is about the percent that ionizes. Dilute is about how much is in a liter.",
        ],
      ],
      "More dilute, larger percent.",
    ),
  ],
  terms: {
    Ka: "The acid ionization constant, [H₃O⁺][A⁻]/[HA].",
    pKa: "−log Ka. A smaller pKa means a stronger acid.",
    Kb: "The base ionization constant, [OH⁻][HB⁺]/[B].",
    "Percent ionization":
      "The percent of a weak acid or base that has reacted with water.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "From pH back to Ka",
      body: "A 0.20 M solution of a weak acid has a pH of 3.00.",
      transferQuestion: "What is Ka?",
      feedback:
        "[H₃O⁺] = [A⁻] = 1.0 × 10⁻³ M, and [HA] is about 0.20 M. Ka = (1.0 × 10⁻³)²/0.20 = 5.0 × 10⁻⁶.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
