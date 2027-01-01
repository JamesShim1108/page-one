import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("8.9", {
  summary: "How to calculate the pH of a buffer with the Henderson–Hasselbalch equation.",
  minutes: 6,
  learningGoals: [
    "8.9.A Identify the pH of a buffer solution based on the identity and concentrations of the conjugate acid-base pair used to create the buffer.",
  ],
  bigIdea: "pH = pKa + log([A⁻]/[HA]).",
  context: "You know how a buffer works. Now find its pH.",
  sections: [
    section(
      "use",
      "pKa, plus a small correction",
      [
        "The Henderson-Hasselbalch equation is on the formula sheet: pH = pKa + log([A⁻]/[HA]). If the two are equal, log 1 = 0, and pH = pKa.",
        order(
          "Find the pH of a buffer with 0.20 M CH₃COOH and 0.30 M CH₃COO⁻. pKa = 4.74",
          "Put the steps in order.",
          [
            "Write the equation: pH = pKa + log([A⁻]/[HA]).",
            "Put in the numbers: 4.74 + log(0.30/0.20).",
            "Calculate: log 1.5 = 0.18.",
            "pH = 4.92.",
          ],
          "There is more base than acid, so the pH has to be above pKa. It is.",
        ),
        sort(
          "What is the pH? pKa = 5.0",
          "Look at the ratio [A⁻]/[HA].",
          ["4.0", "5.0", "6.0"],
          [
            ["[A⁻] = [HA]", 1, "log 1 = 0."],
            ["[A⁻] is 10 times [HA]", 2, "log 10 = 1."],
            ["[HA] is 10 times [A⁻]", 0, "log 0.1 = −1."],
            [
              "0.02 mol A⁻ and 0.02 mol HA in 500 mL",
              1,
              "The ratio is 1, whatever the volume.",
            ],
          ],
        ),
      ],
      "More base: above pKa. More acid: below pKa.",
    ),
    section(
      "choose",
      "Design a buffer",
      [
        "Choose an acid whose pKa is close to the pH that you want. Then adjust the ratio.",
        "For pH 9.0, NH₄⁺ (pKa = 9.3) is a good choice, and CH₃COOH (4.74) is not. You would need log([NH₃]/[NH₄⁺]) = −0.3, so [NH₃]/[NH₄⁺] = 0.5.",
        [
          "Moles are fine",
          "The two are in the same volume, so the ratio of moles is the same as the ratio of concentrations. This saves a step.",
        ],
      ],
      "pKa near the target pH.",
    ),
  ],
  terms: {
    "Henderson-Hasselbalch equation":
      "pH = pKa + log([A⁻]/[HA]), which gives the pH of a buffer.",
    "Buffer ratio": "[A⁻]/[HA]. It sets how far the pH of a buffer is from pKa.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "What is not on the exam",
      body: "The course description leaves out two things: deriving this equation, and calculating how the pH changes after you add acid or base to a buffer.",
      transferQuestion: "What should you be able to do instead?",
      feedback:
        "Find the pH from a ratio, find a ratio from a pH, choose an acid for a buffer, and explain with an equation why the pH hardly changes.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
