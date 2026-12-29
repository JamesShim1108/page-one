import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary: "Some help arrives in a recession before anyone has voted for it.",
  minutes: 6,
  learningGoals: [
    "POL-1.C Define automatic stabilizers, and explain how they moderate business cycles.",
  ],
  bigIdea:
    "Tax revenue and transfer payments change by themselves as GDP changes, and they soften both booms and recessions.",
  context: "Fiscal policy has lags. This kind has none.",
  sections: [
    section(
      "how",
      "Nobody has to decide",
      [
        "When you lose your job, two things happen without a new law. You pay less income tax, and you may receive unemployment benefits. Your spending falls by less than your pay did. Multiply this by millions of people, and AD falls by less than it would have.",
        "In a boom, the same rules work the other way. Incomes rise, people pay more tax, and fewer of them need benefits. AD rises by less, so the economy is less likely to overheat.",
        table(
          "The same rules in two seasons",
          ["What changes", "Recession", "Expansion"],
          [
            ["Tax revenue", "Falls", "Rises"],
            ["Transfer payments", "Rise", "Fall"],
            ["Government budget", "Moves toward a deficit", "Moves toward a surplus"],
            ["Effect on AD", "Holds it up", "Holds it back"],
          ],
        ),
      ],
      "Automatic means no new law.",
    ),
    section(
      "tell",
      "Automatic or discretionary?",
      [
        sort(
          "Does it need a new decision?",
          "All of these happen during a recession.",
          ["Automatic", "Discretionary"],
          [
            [
              "Income tax revenue falls because people earn less.",
              0,
              "The tax law has not changed.",
            ],
            ["Congress sends $1,200 to every adult.", 1, "Someone had to pass a law."],
            [
              "More families qualify for food aid.",
              0,
              "The rules stay the same, and more people meet them.",
            ],
            [
              "The government starts a program to repair schools.",
              1,
              "This is a new decision.",
            ],
            [
              "Laid-off workers collect unemployment benefits.",
              0,
              "The program was there already.",
            ],
          ],
        ),
        "A progressive income tax, in which the rate rises with income, is a strong stabilizer. When incomes fall, people pay a smaller share as well as a smaller amount.",
      ],
      "Old rules, new numbers.",
    ),
    section(
      "limits",
      "Softer, not solved",
      [
        "Automatic stabilizers make the swings smaller. They do not close a gap by themselves. They also mean that a deficit is larger in a recession even if no one in the government has changed a thing.",
      ],
      "They soften, and do not cure.",
    ),
  ],
  terms: {
    "Automatic stabilizer":
      "A tax or transfer that changes by itself as GDP changes and so softens the business cycle.",
    "Progressive income tax": "A tax that takes a larger share of a higher income.",
    "Unemployment benefits": "Payments to people who have lost their jobs.",
  },
  connections: [
    {
      type: "Think again",
      title: "A rule against deficits",
      body: "Some people want a law that forces the government to balance its budget every year.",
      transferQuestion:
        "What would the government have to do in a recession under this rule? What would that do to AD?",
      feedback:
        "Tax revenue falls in a recession, so the government would have to raise tax rates or cut spending. Both lower AD and make the recession deeper. The rule would switch off the automatic stabilizers. People who favor it answer that deficits have costs of their own, which you will study in Unit 5.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
