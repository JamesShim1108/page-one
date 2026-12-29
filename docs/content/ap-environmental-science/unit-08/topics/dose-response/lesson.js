import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("8.13", {
  summary: "At first, nothing happens. Then the line begins to climb.",
  minutes: 5,
  learningGoals: ["EIN-3.B Evaluate dose response curves."],
  bigIdea:
    "A dose-response curve shows how the effect of a substance grows with the dose. Read the LD₅₀ where the curve crosses 50 percent.",
  context:
    "Students miss over a third of questions on these curves. Practice with the graph until you can find three things: the threshold, the LD₅₀, and the stronger poison.",
  sections: [
    section(
      "read",
      "Read the curve",
      [
        graph(
          "Two substances (made up for practice)",
          "Two S-shaped curves that rise from 0 to 100 percent. Curve A crosses 50 percent at a dose of 20 mg/kg. Curve B crosses 50 percent at 50 mg/kg. A dashed line marks 50 percent.",
          [0, 100],
          [0, 110],
          {
            axisLabels: { x: "dose (mg/kg)", y: "% that die" },
            ticks: { x: 20, y: 25 },
            functions: [
              {
                expr: "100/(1 + exp(-0.3*(x - 20)))",
                label: "A",
                labelAt: 30,
                labelPosition: "nw",
              },
              {
                expr: "100/(1 + exp(-0.16*(x - 50)))",
                label: "B",
                labelAt: 62,
                labelPosition: "se",
                color: 2,
              },
            ],
            asymptotes: [{ y: 50 }],
            points: [
              { at: [20, 50], label: "20", position: "se" },
              { at: [50, 50], label: "50", position: "se" },
            ],
          },
        ),
        order(
          "Find the LD₅₀",
          "Put the steps in order.",
          [
            "Find 50% on the vertical axis.",
            "Go across to the curve.",
            "Go straight down to the horizontal axis.",
            "Read the dose, with its units.",
          ],
          "It takes ten seconds and is worth a point nearly every time it appears.",
        ),
        "The LD₅₀ of A is 20 mg/kg, and that of B is 50 mg/kg. So A is more toxic. Its curve lies to the left.",
      ],
      "Across from 50, down to the dose. Left is stronger.",
    ),
    section(
      "parts",
      "Threshold and slope",
      [
        "The threshold is the lowest dose at which an effect can be seen. Below it, the curve is flat, because the body can deal with small amounts. Some substances may have no threshold, so that any dose carries some risk.",
        "A steep curve means that a small increase in dose does a great deal more harm. This leaves little room for error.",
        table(
          "Three things to read",
          ["Feature", "What it tells you"],
          [
            ["Threshold", "where harm begins"],
            ["LD₅₀", "the dose that kills half"],
            ["Steepness", "how quickly harm grows"],
          ],
        ),
        [
          "ED₅₀ is not LD₅₀",
          "Some curves show an effect other than death, such as sleep. Then the dose at 50% is the ED₅₀, the effective dose. Read the label on the vertical axis first.",
        ],
      ],
      "Where it starts, where it kills half, how steep it is.",
    ),
  ],
  terms: {
    "Dose-response curve":
      "A graph that shows how the effect of a substance changes with its dose.",
    "Threshold dose": "The lowest dose at which an effect can be seen.",
    "ED₅₀":
      "The dose that causes an effect other than death in 50 percent of a population.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Which would you use?",
      body: "A medicine puts half of the patients to sleep at 10 mg/kg (ED₅₀) and kills half of the test animals at 12 mg/kg (LD₅₀).",
      transferQuestion: "Is this a safe medicine? Explain.",
      feedback:
        "No. The dose that works is almost the same as the dose that kills, so a small mistake could be deadly. A safe medicine has an LD₅₀ that is many times its ED₅₀.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8", "princeton-9"],
});
