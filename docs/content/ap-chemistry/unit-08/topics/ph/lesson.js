import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.1", {
  summary:
    "How to calculate pH and pOH, and how they relate to the autoionization of water.",
  minutes: 7,
  learningGoals: [
    "8.1.A Calculate the values of pH and pOH, based on Kw and the concentration of all species present in a neutral solution of water.",
  ],
  bigIdea: "pH = −log[H₃O⁺], and at 25°C, pH + pOH = 14.",
  context:
    "In Unit 4, you followed protons from acids to bases. In Unit 7, you learned about equilibrium. This unit puts the two together.",
  sections: [
    section(
      "scale",
      "One step is a factor of ten",
      [
        "Pure water at 25°C has [H₃O⁺] = 1.0 × 10⁻⁷ M. The power of ten is what matters, so we write only that: pH = −log[H₃O⁺] = 7.00.",
        "A solution with pH 3 has ten times as much H₃O⁺ as one with pH 4, and a hundred times as much as one with pH 5. A lower pH means more acid.",
        sort(
          "Find the pH",
          "Look at the power of ten.",
          ["2", "7", "11"],
          [
            ["[H₃O⁺] = 1 × 10⁻² M", 0, "−log(10⁻²) = 2."],
            ["[H₃O⁺] = 1 × 10⁻¹¹ M", 2, "−log(10⁻¹¹) = 11. This is a base."],
            ["Pure water at 25°C", 1, "[H₃O⁺] = 1 × 10⁻⁷ M."],
            ["[OH⁻] = 1 × 10⁻³ M at 25°C", 2, "pOH = 3, so pH = 14 − 3 = 11."],
          ],
        ),
        [
          "H⁺ or H₃O⁺?",
          "A bare proton does not float around in water. It sticks to a water molecule and makes H₃O⁺. On the exam, you may write H⁺(aq) or H₃O⁺(aq).",
        ],
      ],
      "Down 1 in pH, 10 times the acid.",
    ),
    section(
      "water",
      "Water reacts with itself",
      [
        "A few water molecules pass a proton to each other: 2 H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq). The equilibrium constant is Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25°C.",
        "This is true in every water solution, and not only in pure water. If one of the two goes up, the other has to go down.",
        order(
          "[H₃O⁺] = 2.5 × 10⁻⁴ M at 25°C. Find [OH⁻], pH, and pOH",
          "Put the steps in order.",
          [
            "Use Kw: [OH⁻] = 1.0 × 10⁻¹⁴/2.5 × 10⁻⁴.",
            "Calculate: [OH⁻] = 4.0 × 10⁻¹¹ M.",
            "pH = −log(2.5 × 10⁻⁴) = 3.60.",
            "pOH = 14.00 − 3.60 = 10.40.",
          ],
          "Check: −log(4.0 × 10⁻¹¹) is also 10.40.",
        ),
      ],
      "[H₃O⁺] times [OH⁻] is always Kw.",
    ),
    section(
      "temperature",
      "Neutral is not always 7",
      [
        "Water is neutral when [H₃O⁺] = [OH⁻]. At 25°C, this happens at pH 7.00. The reaction of water with itself absorbs heat, so Kw is larger when it is hot. At 50°C, Kw is about 5.5 × 10⁻¹⁴, and the pH of pure water is 6.63.",
        [
          "Hot water is still neutral",
          "A pH of 6.63 at 50°C does not mean that the water is acidic. There is just as much OH⁻ as H₃O⁺.",
        ],
      ],
      "Neutral means equal, not 7.",
    ),
  ],
  terms: {
    pH: "−log[H₃O⁺], a measure of how acidic a solution is.",
    pOH: "−log[OH⁻].",
    Kw: "The ion product of water, [H₃O⁺][OH⁻]. It is 1.0 × 10⁻¹⁴ at 25°C.",
    Autoionization: "The reaction in which one water molecule gives a proton to another.",
    "Neutral solution": "A solution in which [H₃O⁺] = [OH⁻].",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Go backward",
      body: "You are given a pH and need a concentration.",
      transferQuestion: "A solution has pH 4.30. What is [H₃O⁺]?",
      feedback:
        "[H₃O⁺] = 10^(−4.30) = 5.0 × 10⁻⁵ M. A quick check: 4.30 is between 4 and 5, so the answer has to be between 10⁻⁴ and 10⁻⁵.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
