import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "How long-run average total cost reflects economies and diseconomies of scale.",
  minutes: 8,
  learningGoals: [
    "PRD-1.A Define returns to scale, economies of scale, and minimum efficient scale, and explain the long-run average total cost curve.",
  ],
  bigIdea:
    "The long-run average cost curve shows the cheapest way to make each quantity when a firm may choose any size.",
  context: "Paloma’s lease ends. Now nothing is fixed.",
  sections: [
    section(
      "envelope",
      "One curve made of many",
      [
        "For every size of kitchen, there is a short-run ATC curve. A tiny kitchen is cheap for 50 empanadas a day and hopeless for 500. The long-run curve follows the lowest cost for each quantity, by moving from one size to the next.",
        graph(
          "Long-run average total cost",
          "Three short-run cost curves for a small, a medium, and a large kitchen, and a long-run curve below them that touches each one. The long-run curve falls, is flat between 4 and 7, and rises after that.",
          [0, 11],
          [0, 10],
          {
            ticks: {
              x: [
                { at: 4, label: "Q₁" },
                { at: 7, label: "Q₂" },
              ],
              y: [{ at: 10, label: "" }],
            },
            grid: false,
            axisLabels: { x: "Quantity", y: "Average cost" },
            height: 320,
            functions: [
              { expr: "3 + (x - 4)^2*0.3", domain: [0.4, 4] },
              { expr: "3 + 0x", domain: [4, 7] },
              {
                expr: "3 + (x - 7)^2*0.3",
                domain: [7, 10.6],
                label: "LRATC",
                labelAt: 9.4,
                labelPosition: "se",
              },
              {
                expr: "3 + (x - 4)^2*0.3 + (x - 2)^2*0.9",
                domain: [0.3, 4],
                label: "Small",
                labelAt: 3.9,
                labelPosition: "n",
                dashed: true,
                color: 2,
              },
              {
                expr: "3 + (x - 5.5)^2*0.8",
                domain: [3, 8],
                label: "Medium",
                labelAt: 5.5,
                labelPosition: "s",
                dashed: true,
                color: 2,
              },
              {
                expr: "3 + (x - 7)^2*0.3 + (x - 9)^2*0.9",
                domain: [7, 10.4],
                label: "Large",
                labelAt: 7.2,
                labelPosition: "n",
                dashed: true,
                color: 2,
              },
            ],
            segments: [
              { from: [4, 0], to: [4, 3], dashed: true, color: 4 },
              { from: [7, 0], to: [7, 3], dashed: true, color: 4 },
            ],
            interactive: false,
          },
        ),
      ],
      "The lowest cost for every output.",
    ),
    section(
      "scale",
      "Falling, flat, rising",
      [
        table(
          "Three parts of the curve",
          ["Part", "Name", "Why"],
          [
            [
              "Falls, up to Q₁",
              "Economies of scale",
              "Workers specialize, and large machines cost less per unit",
            ],
            [
              "Flat, from Q₁ to Q₂",
              "Constant returns to scale",
              "The firm copies what already works",
            ],
            [
              "Rises, after Q₂",
              "Diseconomies of scale",
              "Too many managers, meetings, and mistakes",
            ],
          ],
        ),
        "Returns to scale compare inputs with output. Double every input: if output more than doubles, there are increasing returns to scale. If it exactly doubles, they are constant. If it less than doubles, they are decreasing.",
        sort(
          "Returns to scale",
          "All inputs change by the same percentage.",
          ["Increasing", "Constant", "Decreasing"],
          [
            [
              "Inputs double, and output triples.",
              0,
              "Average cost falls if input prices stay the same.",
            ],
            [
              "Inputs rise by 50%, and output rises by 50%.",
              1,
              "Average cost stays the same.",
            ],
            ["Inputs triple, and output doubles.", 2, "Average cost rises."],
            [
              "Inputs rise by 10%, and output rises by 25%.",
              0,
              "Output grows faster than inputs.",
            ],
          ],
        ),
        [
          "Two ideas that sound alike",
          "Diminishing marginal returns belong to the short run, with one input fixed. Diseconomies of scale belong to the long run, with everything variable. One never explains the other.",
        ],
      ],
      "Economies, constant returns, diseconomies.",
    ),
    section(
      "mes",
      "How many firms fit?",
      [
        "The smallest output at which a firm reaches its lowest long-run average cost is the minimum efficient scale, Q₁ on the graph. Suppose that a town buys 1,000 loaves a day. If the minimum efficient scale is 20 loaves, there is room for 50 bakeries. If a power plant needs to serve 90% of the town to reach its lowest cost, there will be one. Cost curves help to decide how many rivals a market has.",
      ],
      "Small scale, many firms. Large scale, few.",
    ),
  ],
  terms: {
    "Long-run average total cost (LRATC)":
      "The lowest average cost of each output when all inputs can change.",
    "Economies of scale": "Falling long-run average cost as output rises.",
    "Diseconomies of scale": "Rising long-run average cost as output rises.",
    "Returns to scale":
      "The way in which output changes when all inputs change by the same percentage.",
    "Minimum efficient scale":
      "The smallest output at which long-run average total cost is at its lowest.",
  },
  connections: [
    {
      type: "Look ahead",
      title: "A market with room for one",
      body: "Unit 4 calls a market with economies of scale over the whole demand a natural monopoly.",
      transferQuestion:
        "Why would it be wasteful for five companies to lay water pipes under the same street?",
      feedback:
        "Pipes cost a great deal, and each additional home on the same pipe costs little. Average cost keeps falling, so one company can serve everyone more cheaply than five can.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
