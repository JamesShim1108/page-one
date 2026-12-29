import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Strong acids and bases hold nothing back. The concentration on the label is the concentration of ions.",
  minutes: 5,
  learningGoals: [
    "8.2.A Calculate pH and pOH based on concentrations of all species in a solution of a strong acid or a strong base.",
  ],
  bigIdea:
    "For a strong acid, [H₃O⁺] is the concentration of the acid. For a group 2 hydroxide, [OH⁻] is twice the concentration.",
  context: "Start with the easy case, in which no equilibrium is needed.",
  sections: [
    section(
      "acids",
      "Strong acids",
      [
        "HCl, HBr, HI, HNO₃, HClO₄, and H₂SO₄ are the strong acids to know. They ionize completely. In 0.010 M HCl, there are no HCl molecules, and [H₃O⁺] = 0.010 M. So pH = 2.00.",
        sort(
          "Strong or not?",
          "Know the six by heart.",
          ["Strong acid", "Weak acid"],
          [
            ["HNO₃", 0, "It is one of the six."],
            ["HF", 1, "It is weak, although fluorine is so electronegative."],
            ["HClO₄", 0, "It is one of the strongest."],
            ["CH₃COOH", 1, "Vinegar contains it."],
          ],
        ),
      ],
      "All of it ionizes.",
    ),
    section(
      "bases",
      "Strong bases",
      [
        "The hydroxides of group 1, such as NaOH and KOH, are strong bases. So are the heavier ones of group 2, such as Ca(OH)₂, Sr(OH)₂, and Ba(OH)₂. A group 2 hydroxide gives two OH⁻ for each unit.",
        order(
          "Find the pH of 0.0050 M Ba(OH)₂ at 25°C",
          "Put the steps in order.",
          [
            "Two OH⁻ per unit: [OH⁻] = 2 × 0.0050 = 0.010 M.",
            "pOH = −log(0.010) = 2.00.",
            "pH = 14.00 − 2.00.",
            "pH = 12.00.",
          ],
          "If you get a pH below 7 for a base, you have stopped at pOH.",
        ),
      ],
      "OH⁻ first, then pOH, then pH.",
    ),
    section(
      "dilute",
      "Add water",
      [
        "Dilute a strong acid by a factor of 10, and the pH goes up by 1. Dilute it by 100, and the pH goes up by 2.",
        [
          "It never passes 7",
          "If you go on diluting an acid, the pH comes close to 7 but does not go past it. Water’s own H₃O⁺ is still there.",
        ],
      ],
      "Ten times more water, one pH unit.",
    ),
  ],
  terms: {
    "Strong acid": "An acid that ionizes completely in water, such as HCl or HNO₃.",
    "Strong base":
      "A base that dissociates completely in water, such as NaOH or Ba(OH)₂.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Mix two strong solutions",
      body: "50. mL of 0.10 M HCl is mixed with 50. mL of 0.10 M HNO₃.",
      transferQuestion: "What is the pH?",
      feedback:
        "1.00. Each solution has [H₃O⁺] = 0.10 M. Mix them, and it is still 0.10 M. You do not add the concentrations, because the volume doubles too.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
