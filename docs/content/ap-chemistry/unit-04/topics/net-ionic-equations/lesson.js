import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "How to write an equation that shows only the particles that change.",
  minutes: 12,
  learningGoals: [
    "4.2.A Represent changes in matter with a balanced chemical or net ionic equation.",
  ],
  bigIdea:
    "In a solution, many ions only watch. A net ionic equation leaves them out and shows what really happens.",
  context:
    "Every equation in this unit follows one rule: atoms and charge are conserved. What you start with is what you end with, arranged in another way.",
  sections: [
    section(
      "balancing",
      "Count atoms on both sides.",
      [
        "A chemical equation must have the same number of each kind of atom on both sides, because atoms are not made or destroyed. You balance it by changing the coefficients, the numbers in front. Never change the subscripts, because that would change the substance.",
        order(
          "Balance C₃H₈ + O₂ → CO₂ + H₂O",
          "Put the steps in order. Start with atoms that appear in only one substance on each side.",
          [
            "Balance carbon: C₃H₈ + O₂ → 3CO₂ + H₂O",
            "Balance hydrogen: C₃H₈ + O₂ → 3CO₂ + 4H₂O",
            "Count oxygen on the right: 6 + 4 = 10",
            "Balance oxygen: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          ],
          "Oxygen is an element by itself here, so save it for last. Its coefficient does not affect anything else.",
        ),
        "State symbols tell where each substance is: (s) solid, (l) liquid, (g) gas, and (aq) dissolved in water.",
      ],
      "Change coefficients and not subscripts.",
    ),
    section(
      "three-equations",
      "One reaction, three equations.",
      [
        "Mix solutions of silver nitrate and sodium chloride, and white silver chloride forms.",
        table(
          "Three ways to write the reaction",
          ["Kind", "Equation", "What it shows"],
          [
            [
              "Molecular",
              "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
              "Which substances you mix and make",
            ],
            [
              "Complete ionic",
              "Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻",
              "Every particle that is present",
            ],
            [
              "Net ionic",
              "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
              "Only the particles that change",
            ],
          ],
        ),
        "Na⁺ and NO₃⁻ are the same before and after. They are spectator ions, and they cancel.",
        sort(
          "Separate it into ions, or keep it whole?",
          "Decide how to write each substance in a complete ionic equation.",
          ["Write as ions", "Keep whole"],
          [
            ["KNO₃(aq)", 0, "It is a dissolved ionic compound."],
            ["AgCl(s)", 1, "It is a solid, so its ions are held together."],
            ["HCl(aq)", 0, "It is a strong acid, so it ionizes completely."],
            ["H₂O(l)", 1, "Water is a molecule and barely ionizes."],
            [
              "HC₂H₃O₂(aq)",
              1,
              "Acetic acid is a weak acid, so most of it stays as molecules.",
            ],
          ],
        ),
      ],
      "Split dissolved salts, strong acids, and strong bases. Keep solids, liquids, gases, and weak acids whole.",
    ),
    section(
      "charge",
      "Check the charge, too.",
      [
        "A net ionic equation must have the same total charge on both sides. Look at Al(s) + Cu²⁺(aq) → Al³⁺(aq) + Cu(s). The atoms balance, but the charge is 2+ on the left and 3+ on the right, so the equation is wrong.",
        "The correct equation is 2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s). Now the charge is 6+ on both sides.",
        [
          "Zero is not required",
          "The total charge does not have to be 0. It only has to be the same on both sides.",
        ],
      ],
      "Atoms balance, and charge balances. Check both.",
    ),
  ],
  terms: {
    Coefficient: "The number in front of a formula in an equation. It tells how many.",
    "Molecular equation": "An equation that shows whole formulas for every substance.",
    "Complete ionic equation":
      "An equation that shows dissolved strong electrolytes as separate ions.",
    "Net ionic equation": "An equation that shows only the particles that change.",
    "Spectator ion": "An ion that is in the solution but does not change.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Same net equation, different bottles",
      body: "Many mixtures share one net ionic equation. Any soluble silver salt with any soluble chloride gives Ag⁺ + Cl⁻ → AgCl. That is why chemists prefer net ionic equations: they show the chemistry and not the labels on the bottles.",
      transferQuestion:
        "Write the net ionic equation for mixing Ba(NO₃)₂(aq) and Na₂SO₄(aq), which forms solid BaSO₄.",
      feedback: "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Na⁺ and NO₃⁻ are spectators.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
