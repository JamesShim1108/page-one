import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.6", {
  summary:
    "How shifts in aggregate demand and supply affect output, employment, and the price level.",
  minutes: 10,
  learningGoals: [
    "MOD-2.H Explain how the economy responds in the short run to a shock to AD or SRAS.",
  ],
  bigIdea:
    "AD shocks move output and prices in the same direction, and SRAS shocks move them in opposite directions.",
  context: "The model is ready. Now hit it with something.",
  sections: [
    section(
      "demand",
      "When spending changes",
      [
        graph(
          "An economy in billions of dollars. Shift either curve.",
          "AD slopes down and SRAS slopes up. They cross at a real GDP of 500 and a price level of 100, on the vertical LRAS line at 500.",
          [300, 700],
          [60, 140],
          {
            ticks: { x: 100, y: 20 },
            axisLabels: { x: "Real GDP", y: "Price level" },
            height: 340,
            sliders: [
              { name: "a", label: "Shift AD", min: -100, max: 100, step: 20, value: 0 },
              { name: "b", label: "Shift SRAS", min: -100, max: 100, step: 20, value: 0 },
            ],
            functions: [
              {
                expr: "100 - 0.2(x - 500 - a)",
                label: "AD",
                labelAt: 640,
                labelPosition: "ne",
              },
              {
                expr: "100 + 0.2(x - 500 - b)",
                label: "SRAS",
                labelAt: 640,
                labelPosition: "nw",
                color: 2,
              },
            ],
            segments: [
              {
                from: [500, 138],
                to: [500, 60],
                label: "LRAS",
                labelAt: 500,
                labelPosition: "e",
                color: 4,
              },
            ],
            points: [
              {
                at: ["500 + (a + b)/2", "100 + (a - b)/10"],
                label: "Y {500 + (a + b)/2}, PL {100 + (a - b)/10}",
                position: "e",
              },
            ],
          },
        ),
        "Move AD to the right. Output and the price level both rise, and unemployment falls. This is demand-pull inflation: buyers are bidding for more than the economy can easily make. Move AD to the left, and all of it reverses. This is how most recessions begin.",
      ],
      "AD: output and prices move together.",
    ),
    section(
      "supply",
      "When costs change",
      [
        "Put AD back, and move SRAS to the left. Prices rise, and output falls. This is cost-push inflation, and it is the worst of both: higher prices and fewer jobs at once. The name for this is stagflation.",
        "A positive supply shock is the best of both. Output rises, and the price level falls.",
        table(
          "Four shocks to know by heart",
          ["Shift", "Price level", "Real GDP", "Unemployment"],
          [
            ["AD right", "Up", "Up", "Down"],
            ["AD left", "Down", "Down", "Up"],
            ["SRAS right", "Down", "Up", "Down"],
            ["SRAS left", "Up", "Down", "Up"],
          ],
        ),
      ],
      "SRAS: output and prices move apart.",
    ),
    section(
      "headline",
      "From a headline to a graph",
      [
        sort(
          "What happens in the short run?",
          "Start from full employment.",
          [
            "Prices up, output up",
            "Prices down, output down",
            "Prices up, output down",
            "Prices down, output up",
          ],
          [
            [
              "Consumers lose confidence and stop buying cars.",
              1,
              "C falls, and AD shifts left.",
            ],
            ["The price of oil triples.", 2, "Costs rise, and SRAS shifts left."],
            [
              "The government doubles its spending on defense.",
              0,
              "G rises, and AD shifts right.",
            ],
            [
              "A new kind of battery makes energy cheap.",
              3,
              "Costs fall, and SRAS shifts right.",
            ],
            [
              "A trading partner grows quickly and buys more exports.",
              0,
              "Xn rises, and AD shifts right.",
            ],
          ],
        ),
        [
          "One event, one curve",
          "It is tempting to shift both curves so that the graph “balances.” Shift one, find the new crossing, and stop.",
        ],
      ],
      "Ask: spending or costs?",
    ),
  ],
  terms: {
    "Demand-pull inflation": "Inflation caused by a rightward shift of AD.",
    "Cost-push inflation": "Inflation caused by a leftward shift of SRAS.",
    Stagflation: "Falling output and rising prices at the same time.",
  },
  connections: [
    {
      type: "In history",
      title: "The 1970s",
      body: "In 1973, several oil-producing countries cut off sales to the United States and others, and the price of oil about quadrupled within months.",
      transferQuestion:
        "Which curve shifted? Why was the result hard to fix with one policy?",
      feedback:
        "SRAS shifted left, so prices rose while output fell. A policy that raises AD would bring back jobs and push prices up even more. One that lowers AD would slow prices and cost more jobs.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
