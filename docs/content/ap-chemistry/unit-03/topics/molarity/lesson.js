import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.7", {
  summary: "How to describe, make, and dilute a solution.",
  minutes: 9,
  learningGoals: [
    "3.7.A Calculate the number of solute particles, volume, or molarity of solutions.",
  ],
  bigIdea:
    "Molarity turns a volume that you can measure into a number of moles that you can count with.",
  context:
    "Most reactions in a laboratory happen in solution. From here on, you will use molarity in every unit.",
  sections: [
    section(
      "what-is-a-solution",
      "The same all the way through.",
      [
        "A solution is a homogeneous mixture: every part of it has the same makeup. A solution can be a liquid, such as salt water, a gas, such as air, or a solid, such as brass. In a heterogeneous mixture, such as sandy water, different parts have different properties.",
        "The solute is what is dissolved, and the solvent does the dissolving. Molarity is the most common way to give a concentration: M = moles of solute ÷ liters of solution.",
        [
          "Liters of solution",
          "The volume is that of the finished solution, and not of the water that you added. The solute takes up some space too.",
        ],
        sort(
          "Solution or not?",
          "Decide whether each mixture is homogeneous.",
          ["Solution", "Heterogeneous mixture"],
          [
            ["Clear apple juice", 0, "Every sip is the same."],
            ["Oil and vinegar", 1, "They separate into layers."],
            ["Brass, copper mixed evenly with zinc", 0, "It is a solid solution."],
            ["Muddy water", 1, "Bits of soil settle to the bottom."],
          ],
        ),
      ],
      "M = moles of solute ÷ liters of solution.",
    ),
    section(
      "making-one",
      "Make a solution from a solid.",
      [
        "How much NaOH do you need for 250.0 mL of a 0.400 M solution? Moles = M × L = 0.400 × 0.2500 = 0.100 mol. Mass = 0.100 mol × 40.00 g/mol = 4.00 g.",
        order(
          "Prepare 250.0 mL of the solution",
          "Put the steps in order.",
          [
            "Weigh 4.00 g of NaOH",
            "Put it in a 250 mL volumetric flask that is partly filled with water",
            "Swirl until all of the solid dissolves",
            "Add water up to the 250 mL mark",
            "Put in the stopper and turn the flask over several times",
          ],
          "If you add 250 mL of water to the solid, the final volume is not exactly 250 mL. Fill to the mark at the end.",
        ),
      ],
      "Dissolve first, and then fill to the mark.",
    ),
    section(
      "ions-and-dilution",
      "Count ions, and dilute.",
      [
        "An ionic compound separates into ions when it dissolves. A 0.10 M solution of CaCl₂ is 0.10 M in Ca²⁺ and 0.20 M in Cl⁻.",
        table(
          "Ions in a 0.10 M solution",
          ["Solute", "Cation", "Anion"],
          [
            ["NaCl", "0.10 M Na⁺", "0.10 M Cl⁻"],
            ["CaCl₂", "0.10 M Ca²⁺", "0.20 M Cl⁻"],
            ["Al₂(SO₄)₃", "0.20 M Al³⁺", "0.30 M SO₄²⁻"],
            ["C₆H₁₂O₆ (sugar)", "None", "None. It dissolves as whole molecules"],
          ],
        ),
        "When you add water, the moles of solute do not change. So M₁V₁ = M₂V₂. If 50.0 mL of 6.0 M HCl is diluted to 300.0 mL, the new concentration is 6.0 × 50.0/300.0 = 1.0 M.",
        [
          "Diluted to, or diluted with",
          "“Diluted to 300 mL” gives the final volume. “Diluted with 300 mL” means that you add 300 mL, so the final volume is about 350 mL.",
        ],
      ],
      "Dilution changes the volume and not the moles.",
    ),
  ],
  terms: {
    Solution: "A homogeneous mixture.",
    Solute: "The substance that is dissolved.",
    Solvent: "The substance that does the dissolving.",
    Molarity: "Moles of solute per liter of solution.",
    Dilution: "Lowering a concentration by adding solvent.",
  },
  connections: [
    {
      type: "Lab",
      title: "What if the flask is overfilled?",
      body: "If water goes past the mark, the volume is larger than you think, so the true molarity is lower than the label says. Taking some solution out does not fix it, because solute leaves with the water.",
      transferQuestion:
        "Some of the solid spills before it goes into the flask. Is the true molarity higher or lower than planned?",
      feedback: "Lower. There are fewer moles of solute in the same volume.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
