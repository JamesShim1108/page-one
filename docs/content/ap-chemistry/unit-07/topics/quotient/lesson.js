import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "Two letters, one formula. K is where the reaction wants to be, and Q is where it is now.",
  minutes: 7,
  learningGoals: [
    "7.3.A Represent the reaction quotient Qc or Qp, for a reversible reaction, and the corresponding equilibrium expressions Kc = Qc or Kp = Qp.",
  ],
  bigIdea:
    "Products over reactants, each raised to its coefficient. Leave out solids and pure liquids.",
  context:
    "“More product than reactant” is not very exact. This topic gives you a number.",
  sections: [
    section(
      "write",
      "Write the expression",
      [
        "For a A + b B ⇌ c C + d D, the expression is Q = [C]ᶜ[D]ᵈ/([A]ᵃ[B]ᵇ). Products go on top. Each coefficient becomes an exponent.",
        "For N₂ + 3 H₂ ⇌ 2 NH₃, Kc = [NH₃]²/([N₂][H₂]³). With partial pressures, Kp = (P of NH₃)²/((P of N₂)(P of H₂)³).",
        [
          "Here, coefficients are allowed",
          "In a rate law, you may not use the coefficients of an overall equation. In an equilibrium expression, you must.",
        ],
      ],
      "Products on top, coefficients as powers.",
    ),
    section(
      "leave-out",
      "What to leave out",
      [
        "Solids and pure liquids do not appear. The concentration of a solid does not change when you have more of it. In a dilute solution, water is almost pure, so it is left out too.",
        sort(
          "Does it belong in the expression?",
          "Look at the state of each substance.",
          ["In", "Out"],
          [
            [
              "CO₂(g) in CaCO₃(s) ⇌ CaO(s) + CO₂(g)",
              0,
              "It is a gas. So Kp is just the pressure of CO₂.",
            ],
            ["CaO(s) in the same reaction", 1, "It is a solid."],
            ["H₂O(l) in HF(aq) + H₂O(l) ⇌ H₃O⁺(aq) + F⁻(aq)", 1, "It is the solvent."],
            [
              "H₂O(g) in CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)",
              0,
              "Here water is a gas, so it counts.",
            ],
          ],
        ),
      ],
      "Gases and dissolved substances only.",
    ),
    section(
      "compare",
      "Q now, K at the end",
      [
        "Q uses the concentrations at any moment. K uses the concentrations at equilibrium. As a reaction goes on, Q moves toward K. When Q = K, the system is at equilibrium.",
        order(
          "Find Q for H₂ + I₂ ⇌ 2 HI when [H₂] = 0.20, [I₂] = 0.10, and [HI] = 0.40",
          "Put the steps in order.",
          [
            "Write the expression: [HI]²/([H₂][I₂]).",
            "Put in the numbers: (0.40)²/((0.20)(0.10)).",
            "Calculate the top and the bottom: 0.16/0.020.",
            "Divide: Q = 8.0.",
          ],
          "K for this reaction may be a different number. Comparing them is the next step.",
        ),
      ],
      "Same formula, different moment.",
    ),
  ],
  terms: {
    "Reaction quotient":
      "Q, the ratio of products to reactants at any moment, each raised to its coefficient.",
    "Equilibrium constant":
      "K, the value of Q at equilibrium. It depends only on the reaction and the temperature.",
    "Partial pressure":
      "The part of the total pressure that comes from one gas. Kp uses partial pressures.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Kc or Kp?",
      body: "The exam does not ask you to change one into the other. But you have to use the one that fits the data.",
      transferQuestion:
        "A question gives partial pressures in atm. Which one do you use?",
      feedback:
        "Kp, with the pressures in atm. If a question gives molarities, use Kc. Do not mix the two in one expression.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
