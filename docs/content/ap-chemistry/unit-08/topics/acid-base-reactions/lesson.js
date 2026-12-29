import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "Mix an acid and a base, and first ask what is left when the reaction is over.",
  minutes: 9,
  learningGoals: [
    "8.4.A Explain the relationship among the concentrations of major species in a mixture of weak and strong acids and bases.",
  ],
  bigIdea:
    "If either one is strong, the reaction goes to completion. Do the stoichiometry first, and then think about equilibrium.",
  context:
    "You can find the pH of one acid or one base. Now put two into the same beaker.",
  sections: [
    section(
      "strong-strong",
      "Strong with strong",
      [
        "H⁺(aq) + OH⁻(aq) → H₂O(l). Subtract moles, and whatever is left over sets the pH.",
        order(
          "Mix 30.0 mL of 0.10 M HCl with 20.0 mL of 0.10 M NaOH. Find the pH",
          "Put the steps in order.",
          [
            "Find the moles: 0.0030 mol H⁺ and 0.0020 mol OH⁻.",
            "Subtract: 0.0010 mol H⁺ is left.",
            "Divide by the total volume: 0.0010 mol/0.0500 L = 0.020 M.",
            "pH = −log(0.020) = 1.70.",
          ],
          "Use the total volume. This is the step that people forget.",
        ),
      ],
      "Subtract moles, divide by total volume.",
    ),
    section(
      "weak-strong",
      "Weak with strong",
      [
        "Acetic acid reacts completely with OH⁻: HA(aq) + OH⁻(aq) → A⁻(aq) + H₂O(l). HA is weak, so write it as a whole molecule.",
        table(
          "What is in the beaker afterward?",
          ["Mix HA with…", "Left over", "The pH"],
          [
            ["less OH⁻ than HA", "HA and A⁻", "set by a buffer"],
            ["equal moles of OH⁻", "A⁻ only", "a little above 7"],
            ["more OH⁻ than HA", "A⁻ and OH⁻", "set by the extra OH⁻"],
          ],
        ),
        "In the middle case, A⁻ takes a few protons from water, A⁻ + H₂O ⇌ HA + OH⁻, so the solution is slightly basic. For a weak base with a strong acid, everything is turned around, and equal moles give a slightly acidic solution.",
        sort(
          "What is left?",
          "Start with 0.010 mol of HA, a weak acid.",
          ["HA and A⁻", "Only A⁻", "A⁻ and OH⁻"],
          [
            ["Add 0.004 mol NaOH", 0, "0.006 mol of HA is left. This is a buffer."],
            ["Add 0.010 mol NaOH", 1, "All of the HA has reacted."],
            ["Add 0.012 mol NaOH", 2, "0.002 mol of OH⁻ is extra."],
            ["Add 0.005 mol NaOH", 0, "Half has reacted, so HA and A⁻ are equal."],
          ],
        ),
      ],
      "Who is left over?",
    ),
    section(
      "weak-weak",
      "Weak with weak",
      [
        "Two weak partners reach an equilibrium: HA + B ⇌ A⁻ + HB⁺. It favors the side with the weaker acid and the weaker base.",
        [
          "Strong ions out, weak molecules in",
          "In a net ionic equation, a strong acid is written as H⁺ (or H₃O⁺), and a weak acid stays whole.",
        ],
      ],
      "Weak with weak: use ⇌.",
    ),
  ],
  terms: {
    Neutralization: "The reaction of an acid with a base.",
    "Excess reagent": "The reactant that is left over when the other one is used up.",
    "Major species": "The particles that are present in large amounts in a solution.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name what is in the beaker",
      body: "Before you use any formula for pH, list the major species after the reaction.",
      transferQuestion:
        "25 mL of 0.10 M NH₃ is mixed with 25 mL of 0.10 M HCl. What are the major species, apart from water, and is the solution acidic?",
      feedback:
        "NH₄⁺ and Cl⁻. The moles are equal, so no NH₃ and no H₃O⁺ from HCl is left. NH₄⁺ is a weak acid, so the solution is slightly acidic.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
