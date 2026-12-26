import { lesson as build, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "Why does a welder earn more this year? Look at what welders make, and at who else can weld.",
  minutes: 7,
  learningGoals: [
    "PRD-4.B Explain how changes in the determinants of factor demand and factor supply affect a factor market.",
  ],
  bigIdea:
    "Labor demand follows the value of what workers make, and labor supply follows people’s other choices.",
  context: "You know where the curves come from. Now push them.",
  sections: [
    section(
      "demand",
      "What shifts labor demand",
      [
        "Labor demand is MRP, and MRP is marginal product × marginal revenue. So whatever changes one of the two shifts the curve.",
        table(
          "Three reasons",
          ["Change", "Example", "Demand for workers"],
          [
            ["Price of the product", "Solar panels sell for more", "Rises"],
            ["Productivity", "Training doubles the output of each worker", "Rises"],
            [
              "Price of another factor",
              "Robots that replace workers get cheaper",
              "Falls",
            ],
          ],
        ),
        "What about factors that work together? If trucks get cheaper, a company buys more trucks, and it needs more drivers. Robots and packers are substitutes. Trucks and drivers are complements.",
      ],
      "Anything in MP × MR.",
    ),
    section(
      "supply",
      "What shifts labor supply",
      [
        table(
          "Why more people offer to work",
          ["Change", "Example"],
          [
            [
              "Number of workers",
              "People move in, or a large age group reaches working age",
            ],
            ["Education and training", "A college opens a program for welders"],
            ["Other choices", "The wages of plumbers fall, so some become welders"],
            ["Working conditions", "The job becomes safer"],
            ["Preferences and customs", "More people want to work outside the home"],
          ],
        ),
        "The wage of welders itself moves people along the curve. It does not shift it.",
      ],
      "People, skills, and other choices.",
    ),
    section(
      "both",
      "Read the result",
      [
        sort(
          "What happens to the wage of nurses?",
          "First choose the curve, and then the direction.",
          ["Rises", "Falls"],
          [
            [
              "The population gets older and needs more care.",
              0,
              "Demand for care rises, so demand for nurses rises.",
            ],
            [
              "Nursing schools double their number of students.",
              1,
              "Supply shifts right.",
            ],
            [
              "Software lets each nurse look after more patients, and hospitals gain more from each one.",
              0,
              "Productivity raises MRP, so demand shifts right.",
            ],
            [
              "Pay for paramedics, a job that nurses could take, goes up.",
              0,
              "Some nurses change jobs, so supply shifts left.",
            ],
          ],
        ),
        sketch(
          "More demand for nurses",
          "Labor demand shifts right from D₁ to D₂ along an upward-sloping supply curve. The wage rises from W₁ to W₂, and the number of nurses rises from L₁ to L₂.",
          ["Nurses", "Wage"],
          [
            ["D₁", "down", 8],
            ["D₂", "down", 11, { color: 1, dashed: true }],
            ["S", "up", 0, 2],
          ],
          [
            ["D₁", "S", "", "L₁", "W₁"],
            ["D₂", "S", "", "L₂", "W₂"],
          ],
        ),
      ],
      "Pick the curve, and then read the wage.",
    ),
  ],
  terms: {
    Productivity: "The output that one unit of a factor makes.",
    "Labor supply": "The number of people or hours offered at each wage.",
    "Substitute factors":
      "Factors that can replace each other, such as robots and packers.",
    "Complementary factors":
      "Factors that are used together, such as trucks and drivers.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two markets, one story",
      body: "Questions often start in the product market and end in the factor market.",
      transferQuestion:
        "Peanut butter becomes more popular. What happens to the wage of people who pick peanuts? Give every step.",
      feedback:
        "Demand for peanut butter shifts right, so its price rises. The marginal revenue product of pickers rises, so demand for pickers shifts right. Their wage rises, and more are hired.",
    },
  ],
  sourceIds: ["khan", "fiveable-5", "albert-5"],
});
