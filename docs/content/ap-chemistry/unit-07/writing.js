// Free-response practice in the AP Chemistry format: one long question and one short one.
// Data are made up unless a source is given.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(7, 1, {
    title: "Brown gas, clear gas",
    headline: "Find K, compare Q with K, and explain a change of color.",
    kind: "Long question",
    prompt:
      "Dinitrogen tetroxide, N₂O₄, is colorless. Nitrogen dioxide, NO₂, is brown. In a rigid, sealed flask at 350 K, N₂O₄(g) ⇌ 2 NO₂(g), and ΔH° = +57 kJ/mol. The flask starts with 2.00 atm of N₂O₄ and no NO₂. At equilibrium, the pressure of NO₂ is 2.40 atm. (The data are hypothetical.)",
    parts: [
      {
        id: "a1",
        ask: "Write the expression for Kp.",
        points: [["Expression", "Earn the point for (P of NO₂)² ÷ (P of N₂O₄)."]],
        answer: "Kp = (P of NO₂)²/(P of N₂O₄).",
        review: ["7.3", "write", "Write the expression"],
      },
      {
        id: "a2",
        ask: "Calculate the pressure of N₂O₄ at equilibrium and the value of Kp.",
        points: [
          ["Pressure of N₂O₄", "Earn the point for 2.00 − 1.20 = 0.80 atm."],
          ["Kp", "Earn the point for (2.40)² ÷ 0.80 = 7.2."],
        ],
        answer:
          "2.40 atm of NO₂ comes from 1.20 atm of N₂O₄, so 2.00 − 1.20 = 0.80 atm is left. Kp = (2.40)²/0.80 = 7.2.",
        review: ["7.4", "table", "When you know only some of it"],
      },
      {
        id: "b1",
        ask: "A second flask at 350 K holds 1.00 atm of N₂O₄ and 3.00 atm of NO₂. Calculate Q, and predict the direction of the net reaction.",
        points: [
          ["Q", "Earn the point for (3.00)² ÷ 1.00 = 9.0."],
          ["Direction with a reason", "Earn the point for toward N₂O₄, because Q > K."],
        ],
        answer:
          "Q = (3.00)²/1.00 = 9.0. Q is larger than K (7.2), so there is a net reaction in reverse, toward N₂O₄.",
        review: ["7.7", "direction", "First, which way?"],
      },
      {
        id: "c1",
        ask: "The first flask is heated to 400 K. How does the color of the gas change? Explain.",
        points: [
          ["Change", "Earn the point for stating that it becomes darker brown."],
          [
            "Reason",
            "Earn the point for stating that the forward reaction is endothermic, so K becomes larger and more NO₂ forms.",
          ],
        ],
        answer:
          "It becomes darker brown. The forward reaction absorbs heat, so K is larger at 400 K. Now Q < K, and more NO₂ forms.",
        review: ["7.10", "k-changes", "When K moves"],
      },
      {
        id: "d1",
        ask: "At 350 K, the volume of the first flask is suddenly cut in half. A student says that no shift occurs, because both pressures double. Is the student correct? Use Q in your answer.",
        points: [
          [
            "Effect on Q",
            "Earn the point for stating that Q doubles, because the numerator is multiplied by 4 and the denominator by 2.",
          ],
          [
            "Conclusion",
            "Earn the point for stating that the student is wrong, because Q > K and there is a net reaction toward N₂O₄.",
          ],
        ],
        answer:
          "The student is not correct. Both pressures double, but the pressure of NO₂ is squared. The numerator is multiplied by 4 and the denominator by 2, so Q = 2K. Q > K, so there is a net reaction toward N₂O₄, the side with fewer moles of gas.",
        review: ["7.10", "q-changes", "When Q moves"],
      },
      {
        id: "e1",
        ask: "At equilibrium, are the molecules in the flask still reacting? Explain.",
        points: [
          [
            "Explanation",
            "Earn the point for yes, with equal forward and reverse rates.",
          ],
        ],
        answer:
          "Yes. N₂O₄ keeps splitting, and NO₂ keeps combining. The two rates are equal, so the pressures do not change.",
        review: ["7.1", "dynamic", "Constant, but not equal"],
      },
    ],
    alternate:
      "In (a2), you can use the letter x for the change in N₂O₄: 2x = 2.40, so x = 1.20 atm.",
    errors: [
      "Forgetting to square the pressure of NO₂.",
      "Subtracting 2.40 from 2.00. One N₂O₄ makes two NO₂.",
      "Writing “it shifts to the right” in (c) without explaining why.",
      "Writing that the reaction stops at equilibrium.",
    ],
  }),
  frq(7, 2, {
    title: "How much silver?",
    headline: "Calculate a solubility, and then determine how to reduce it.",
    kind: "Short question",
    prompt: "The Ksp of silver chloride, AgCl, is 1.8 × 10⁻¹⁰ at 25°C.",
    parts: [
      {
        id: "a1",
        ask: "Write the equation for the dissolving of AgCl, with states, and calculate its molar solubility in pure water.",
        points: [
          ["Equation", "Earn the point for AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)."],
          ["Solubility", "Earn the point for √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M."],
        ],
        answer: "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). s² = 1.8 × 10⁻¹⁰, so s = 1.3 × 10⁻⁵ M.",
        review: ["7.11", "solve", "From Ksp to solubility"],
      },
      {
        id: "b1",
        ask: "Calculate its molar solubility in 0.020 M NaCl.",
        points: [
          ["Solubility", "Earn the point for 1.8 × 10⁻¹⁰ ÷ 0.020 = 9.0 × 10⁻⁹ M."],
        ],
        answer: "[Cl⁻] is about 0.020 M. s = 1.8 × 10⁻¹⁰/0.020 = 9.0 × 10⁻⁹ M.",
        review: ["7.12", "calculate", "How much less?"],
      },
      {
        id: "c1",
        ask: "Explain the difference between the two answers in terms of Q and Ksp.",
        points: [
          [
            "Explanation",
            "Earn the point for stating that the Cl⁻ from NaCl makes Q reach Ksp when far less Ag⁺ is in solution.",
          ],
        ],
        answer:
          "NaCl already supplies Cl⁻. Therefore, Q = [Ag⁺][Cl⁻] reaches Ksp when much less AgCl has dissolved.",
        review: ["7.12", "idea", "One of the ions is already there"],
      },
    ],
    alternate:
      "In (c), Le Châtelier’s principle is also accepted: the added Cl⁻ shifts the equilibrium toward solid AgCl.",
    errors: [
      "Omitting the states in the equation.",
      "Dividing Ksp by 2 in place of taking the square root.",
      "Stating that Ksp becomes smaller in the NaCl solution.",
    ],
  }),
];
