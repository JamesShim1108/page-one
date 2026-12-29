import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.4", {
  summary:
    "Measure what is in the flask at equilibrium, put it into the expression, and you have K.",
  minutes: 7,
  learningGoals: [
    "7.4.A Calculate Kc or Kp based on experimental observations of concentrations or pressures at equilibrium.",
  ],
  bigIdea:
    "Use equilibrium values only. If you do not have them all, a table of changes will find them.",
  context: "You can write the expression. Now fill it in.",
  sections: [
    section(
      "direct",
      "When you know everything",
      [
        "For H₂ + I₂ ⇌ 2 HI, a flask at equilibrium holds 0.10 M H₂, 0.10 M I₂, and 0.70 M HI. So Kc = (0.70)²/((0.10)(0.10)) = 49.",
        "You could start with other amounts, and the final concentrations would be different. But at the same temperature, the ratio would come out as 49 again.",
      ],
      "Put in the equilibrium values.",
    ),
    section(
      "table",
      "When you know only some of it",
      [
        "Often you know what you started with and one value at the end. Make a table with three rows: initial, change, and equilibrium. The changes follow the coefficients.",
        table(
          "2 SO₂ + O₂ ⇌ 2 SO₃, starting with 1.00 M SO₂ and 1.00 M O₂",
          ["Row", "SO₂", "O₂", "SO₃"],
          [
            ["Initial", "1.00", "1.00", "0"],
            ["Change", "−0.80", "−0.40", "+0.80"],
            ["Equilibrium", "0.20", "0.60", "0.80"],
          ],
        ),
        order(
          "At equilibrium, [SO₃] = 0.80 M. Find Kc",
          "Put the steps in order.",
          [
            "SO₃ went from 0 to 0.80, so its change is +0.80.",
            "SO₂ has the same coefficient: −0.80.",
            "O₂ has half of the coefficient: −0.40.",
            "Add the rows: 0.20, 0.60, and 0.80.",
            "Kc = (0.80)²/((0.20)²(0.60)) = 27.",
          ],
          "Only the change row follows the coefficients. The equilibrium row does not.",
        ),
        sort(
          "N₂O₄ ⇌ 2 NO₂. What is the change in N₂O₄?",
          "Use the mole ratio.",
          ["−0.10 M", "−0.20 M", "+0.10 M"],
          [
            ["NO₂ goes up by 0.20 M.", 0, "Half as much N₂O₄ is used."],
            ["NO₂ goes up by 0.40 M.", 1, "0.40 ÷ 2 = 0.20."],
            ["NO₂ goes down by 0.20 M.", 2, "The reaction goes backward."],
            ["NO₂ goes from 0 to 0.20 M.", 0, "The change is +0.20 for NO₂."],
          ],
        ),
      ],
      "Initial, change, equilibrium.",
    ),
  ],
  terms: {
    "ICE table":
      "A table with rows for the initial amounts, the changes, and the equilibrium amounts.",
    "Equilibrium concentration":
      "The concentration of a substance when the system is at equilibrium.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Moles are not molarity",
      body: "A question may give you moles in a 2.0 L container.",
      transferQuestion: "What should you do first?",
      feedback:
        "Divide each number of moles by 2.0 L. Kc needs concentrations in mol/L. If you put moles in, the volume does not always cancel, and your answer can be wrong.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
