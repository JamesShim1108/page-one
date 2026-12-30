import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.5", {
  summary: "How ΔG° is related to the equilibrium constant.",
  minutes: 7,
  learningGoals: [
    "9.5.A Explain whether a process is thermodynamically favored using the relationships between K, ΔG°, and T.",
  ],
  bigIdea: "ΔG° = −RT ln K. Negative ΔG° means K > 1.",
  context:
    "In Unit 7, K told you which side is favored. In this unit, ΔG° does. Here is the link.",
  sections: [
    section(
      "link",
      "Sign and size",
      [
        table(
          "ΔG° and K",
          ["ΔG°", "K", "At equilibrium"],
          [
            ["negative", "greater than 1", "more products"],
            ["0", "1", "about equal"],
            ["positive", "less than 1", "more reactants"],
          ],
        ),
        "The equation is ΔG° = −RT ln K, or K = e^(−ΔG°/RT). Use R = 8.314 J/(mol·K), T in kelvins, and ΔG° in joules.",
        sort(
          "What is K?",
          "Look at the sign of ΔG°.",
          ["K > 1", "K = 1", "K < 1"],
          [
            ["ΔG° = −40 kJ/mol", 0, "Products are favored."],
            ["ΔG° = +15 kJ/mol", 2, "Reactants are favored."],
            ["ΔG° = 0", 1, "ln 1 = 0."],
            ["Ice melting at 25°C", 0, "It is favored above 0°C."],
          ],
        ),
      ],
      "Minus sign: K above 1.",
    ),
    section(
      "calculate",
      "Put in the numbers",
      [
        order(
          "Find K at 298 K for a reaction with ΔG° = −11.4 kJ/mol",
          "Put the steps in order.",
          [
            "Change to joules: −11,400 J/mol.",
            "Find RT: 8.314 × 298 = 2,478 J/mol.",
            "Divide: −(−11,400)/2,478 = 4.60.",
            "Raise e to this power: K = e^(4.60) = 99.",
          ],
          "RT is about 2.5 kJ/mol at room temperature. It is a good number to remember.",
        ),
        "Because of the exponent, a small change in ΔG° makes a big change in K. Each 5.7 kJ/mol multiplies K by about 10 at 298 K. If ΔG° is much smaller than RT, K is close to 1. If it is much larger, K is far from 1.",
      ],
      "Joules, kelvins, and the minus sign.",
    ),
  ],
  terms: {
    "ΔG° = −RT ln K":
      "The equation that links the standard free energy change with the equilibrium constant.",
    "Gas constant, R": "8.314 J/(mol·K) in energy equations.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Not favored is not zero",
      body: "ΔG° = +20 kJ/mol for the ionization of a weak acid.",
      transferQuestion: "Does any of the acid ionize?",
      feedback:
        "Yes, a little. K = e^(−20,000/2,478) = 3 × 10⁻⁴. A positive ΔG° means that reactants are favored at equilibrium. It does not mean that no product forms.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
