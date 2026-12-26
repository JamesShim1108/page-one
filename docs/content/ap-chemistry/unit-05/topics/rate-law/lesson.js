import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "Double a concentration, and the rate may double, become four times as large, or not change at all. Only an experiment can tell you.",
  minutes: 9,
  learningGoals: [
    "5.2.A Represent experimental data with a consistent rate law expression.",
  ],
  bigIdea:
    "Rate = k[A]ᵐ[B]ⁿ, and you find m and n from data, not from the balanced equation.",
  context:
    "You know that concentration affects the rate. A rate law says exactly how much.",
  sections: [
    section(
      "orders",
      "What the exponents say",
      [
        "In rate = k[A]ᵐ[B]ⁿ, the exponent m is the order in A, and n is the order in B. Add them, and you have the overall order. The number k is the rate constant.",
        table(
          "If you double [A]…",
          ["Order in A", "The rate…"],
          [
            ["0", "does not change"],
            ["1", "is multiplied by 2"],
            ["2", "is multiplied by 4"],
          ],
        ),
        [
          "Not from the coefficients",
          "The balanced equation cannot tell you the orders of an overall reaction. You need data.",
        ],
      ],
      "The exponent tells you how the rate responds.",
    ),
    section(
      "data",
      "Compare two trials",
      [
        table(
          "Initial rates for 2 NO + O₂ → 2 NO₂ (made up for practice)",
          ["Trial", "[NO] (M)", "[O₂] (M)", "Rate (M/s)"],
          [
            ["1", "0.10", "0.10", "0.0040"],
            ["2", "0.20", "0.10", "0.0160"],
            ["3", "0.10", "0.30", "0.0120"],
          ],
        ),
        "From trial 1 to trial 2, only [NO] changes. It doubles, and the rate is multiplied by 4. Since 2² = 4, the order in NO is 2. From trial 1 to trial 3, only [O₂] changes. It triples, and so does the rate, so the order in O₂ is 1.",
        order(
          "Find the rate law from a table",
          "Put the steps in order.",
          [
            "Find two trials in which only one concentration changes.",
            "Divide the concentrations, and divide the rates.",
            "Ask which power of the first ratio gives the second.",
            "Do the same for the other reactant.",
            "Write the rate law, and use any trial to find k.",
          ],
          "One change at a time. This is why the experiment was planned that way.",
        ),
      ],
      "Change one, and watch the rate.",
    ),
    section(
      "constant",
      "Find k, with its units",
      [
        "Put trial 1 into rate = k[NO]²[O₂]: 0.0040 = k(0.10)²(0.10), so k = 4.0. The units have to turn M³ into M/s, so k is 4.0 M⁻²s⁻¹.",
        sort(
          "Which units does k have?",
          "Rate is in M/s.",
          ["s⁻¹", "M⁻¹s⁻¹", "M⁻²s⁻¹", "M/s"],
          [
            ["Overall order 1", 0, "s⁻¹ × M = M/s."],
            ["Overall order 2", 1, "M⁻¹s⁻¹ × M² = M/s."],
            ["Overall order 3", 2, "M⁻²s⁻¹ × M³ = M/s."],
            ["Overall order 0", 3, "The rate is equal to k."],
          ],
        ),
        "k does not change when you change a concentration. It does change with temperature.",
      ],
      "The units of k reveal the overall order.",
    ),
  ],
  terms: {
    "Rate law":
      "An equation that gives the rate in terms of the concentrations: rate = k[A]ᵐ[B]ⁿ.",
    "Rate constant": "The number k in a rate law. It depends on temperature.",
    "Reaction order": "The exponent of a concentration in the rate law.",
    "Initial rate":
      "The rate at the very start, when you know all of the concentrations.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "When both change",
      body: "Sometimes no two trials keep a reactant constant.",
      transferQuestion:
        "The order in B is known to be 1. From one trial to another, [A] doubles, [B] doubles, and the rate is multiplied by 8. What is the order in A?",
      feedback:
        "B accounts for a factor of 2. That leaves 8 ÷ 2 = 4 for A, and 4 = 2², so the order in A is 2.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
