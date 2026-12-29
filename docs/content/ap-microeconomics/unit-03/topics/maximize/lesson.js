import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "One rule decides how much every firm in this course makes. It has four letters.",
  minutes: 9,
  learningGoals: [
    "CBA-2.D Define the profit-maximizing rule, and explain the profit-maximizing level of production.",
  ],
  bigIdea:
    "Make another unit as long as it brings in at least as much as it costs: stop where MR = MC.",
  context:
    "Marginal analysis told you how many slices to eat. The same idea tells a firm how many to bake.",
  sections: [
    section(
      "rule",
      "MR = MC",
      [
        "Marginal revenue is the change in total revenue from one more unit. The small bakery from Topic 3.2 can sell every cake for $31, so its marginal revenue is $31.",
        table(
          "Is the next cake worth baking?",
          ["Q", "MR", "MC", "Adds to profit", "Total profit"],
          [
            ["1", "$31", "$20", "+$11", "−$29"],
            ["2", "$31", "$10", "+$21", "−$8"],
            ["3", "$31", "$14", "+$17", "$9"],
            ["4", "$31", "$20", "+$11", "$20"],
            ["5", "$31", "$31", "$0", "$20"],
            ["6", "$31", "$49", "−$18", "$2"],
          ],
        ),
        "Profit is largest at 4 and 5. The fifth cake adds nothing, and by custom we choose the quantity where MR = MC, so the answer is 5. If the numbers never match exactly, choose the last unit for which MR is larger than MC.",
      ],
      "Stop where MR = MC.",
    ),
    section(
      "wrong",
      "Three tempting mistakes",
      [
        sort(
          "Good rule or bad rule?",
          "Would following this advice give the bakery its largest profit?",
          ["Good", "Bad"],
          [
            [
              "Bake as long as the next cake brings in more than it costs.",
              0,
              "This is MR = MC in other words.",
            ],
            [
              "Bake until the average total cost is as low as possible.",
              1,
              "ATC is lowest at 4 here, but at a price of $49 the bakery should make 6.",
            ],
            [
              "Bake as many as you can sell.",
              1,
              "The sixth cake sells, and it loses $18.",
            ],
            [
              "Stop as soon as the profit on the next cake is smaller than on the last one.",
              1,
              "A smaller gain is still a gain.",
            ],
            [
              "Ignore the rent when you choose how many to bake.",
              0,
              "Rent does not change MR or MC.",
            ],
          ],
        ),
      ],
      "Not lowest cost, not most sales.",
    ),
    section(
      "fixed",
      "What a fixed cost cannot do",
      [
        "If the rent rises by $15, every number in the last column falls by $15. The best quantity is still 5. A fixed cost changes how much profit there is, but not where it is largest.",
        graph(
          "Profit at each quantity",
          "Profit rises from −$40 at zero cakes to $20 at 4 and 5 cakes and falls to $2 at 6. A slider for the rent moves the whole curve up or down without moving its peak.",
          [0, 7],
          [-70, 45],
          {
            ticks: { x: 1, y: 20 },
            axisLabels: { x: "Cakes", y: "Profit ($)" },
            sliders: [
              { name: "r", label: "Rent ($)", min: 25, max: 70, step: 5, value: 40 },
            ],
            points: [
              { at: [0, "-r"] },
              { at: [1, "11 - r"] },
              { at: [2, "32 - r"] },
              { at: [3, "49 - r"] },
              { at: [4, "60 - r"] },
              { at: [5, "60 - r"], label: "{60 - r}", position: "ne" },
              { at: [6, "42 - r"] },
            ],
          },
        ),
      ],
      "It moves profit up or down, not sideways.",
    ),
  ],
  terms: {
    "Marginal revenue (MR)": "The change in total revenue from selling one more unit.",
    "Profit-maximizing rule":
      "Produce the quantity at which marginal revenue equals marginal cost.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two answers in one",
      body: "When a question says “How much should the firm produce? Explain,” the second word is worth a point.",
      transferQuestion:
        "At a price of $20, how many cakes should the bakery make? Give the reason in one sentence.",
      feedback:
        "4 cakes, because the marginal revenue of the fourth cake, $20, equals its marginal cost, and the fifth would cost $31.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
