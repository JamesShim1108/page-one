import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary: "The phases of the business cycle, and how they relate to potential output.",
  minutes: 8,
  learningGoals: [
    "MEA-2.A Define the business cycle, its phases and turning points, and the output gap.",
  ],
  bigIdea:
    "Real GDP swings around potential output, and the distance between them is the output gap.",
  context:
    "Output, jobs, and prices rise and fall together. This topic draws them as one picture, and Unit 3 explains it.",
  sections: [
    section(
      "phases",
      "Two phases, two turning points",
      [
        graph(
          "Real GDP over twelve years",
          "A straight dashed line rises slowly from left to right and is labeled potential output. A solid wave rises and falls around it. It peaks near year 3, falls to a trough near year 6, and rises again to a peak near year 9.",
          [0, 12.4],
          [90, 130],
          {
            ticks: { x: 2, y: 10 },
            axisLabels: { x: "Year", y: "Real GDP" },
            height: 310,
            functions: [
              {
                expr: "100 + 1.6x",
                domain: [0, 12],
                label: "Potential",
                labelAt: 11.9,
                labelPosition: "nw",
                dashed: true,
                color: 4,
              },
              {
                expr: "100 + 1.6x + 7sin(1.0472(x - 1.2))",
                domain: [0, 12],
                label: "Actual",
                labelAt: 8.2,
                labelPosition: "nw",
              },
            ],
            points: [
              { at: [2.91, 111.49], label: "Peak", position: "n" },
              { at: [5.49, 101.95], label: "Trough", position: "s" },
            ],
            interactive: false,
          },
        ),
        "From a trough to a peak, real GDP rises. This is an expansion. From a peak to a trough, it falls. This is a recession. The peak and the trough are turning points, and not phases.",
        sort(
          "Where are we in the cycle?",
          "Use the signs in each sentence.",
          ["Expansion", "Recession"],
          [
            [
              "Real GDP has grown for two years, and unemployment is falling.",
              0,
              "Output and jobs both rise.",
            ],
            [
              "Firms lay off workers, and their stockrooms are full.",
              1,
              "Sales are falling, and output follows.",
            ],
            [
              "Real GDP has just passed its lowest point.",
              0,
              "After the trough, the expansion begins.",
            ],
            [
              "Real GDP has fallen for three quarters in a row.",
              1,
              "Falling output is what defines a recession.",
            ],
          ],
        ),
      ],
      "Trough, up, peak, down.",
    ),
    section(
      "gap",
      "The output gap",
      [
        "Potential output is what the economy makes at full employment, when unemployment is at its natural rate. It is not the most that the economy could make in a rush.",
        "Output gap = actual output − potential output. If actual output is lower, the gap is negative, and unemployment is above the natural rate. This is a recessionary gap. If actual output is higher, the gap is positive, unemployment is below the natural rate, and prices are under pressure. This is an inflationary gap.",
        table(
          "What goes with what",
          ["Gap", "Actual output", "Unemployment", "Cyclical unemployment"],
          [
            ["Negative", "Below potential", "Above the natural rate", "Positive"],
            ["None", "At potential", "At the natural rate", "Zero"],
            ["Positive", "Above potential", "Below the natural rate", "Negative"],
          ],
        ),
      ],
      "Actual minus potential.",
    ),
    section(
      "trend",
      "The line and the wave",
      [
        "The slope of the dashed line is long-run growth: more people, more capital, better ideas. The wave is the business cycle. Unit 3 is about the wave, and the end of Unit 5 is about the line.",
        [
          "A recession is not a low level",
          "In a recession, output is falling. Just after a trough, output is low and rising, so the economy is already in an expansion, although it may not feel like one.",
        ],
      ],
      "Growth is the line. The cycle is the wave.",
    ),
  ],
  terms: {
    "Business cycle": "The rise and fall of real GDP and employment over time.",
    Expansion: "The phase in which real GDP rises, from a trough to a peak.",
    Recession: "The phase in which real GDP falls, from a peak to a trough.",
    Peak: "The turning point at which an expansion ends.",
    Trough: "The turning point at which a recession ends.",
    "Potential output": "Real GDP when the economy is at full employment.",
    "Output gap": "Actual output minus potential output.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "Why does the wave happen?",
      body: "So far, you can describe a recession. You cannot explain one.",
      transferQuestion:
        "Think of the market graph in Unit 1. If a whole economy had a demand curve and a supply curve, which shifts would lower its output?",
      feedback:
        "Demand shifting left, or supply shifting left. The first would lower prices too, and the second would raise them. Unit 3 builds exactly this model.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
