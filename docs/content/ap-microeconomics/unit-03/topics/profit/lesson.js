import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary: "A shop can show a profit in its books and still be a bad idea.",
  minutes: 7,
  learningGoals: [
    "CBA-2.C Define accounting, economic, and normal profit, explain how firms respond to them, and calculate them.",
  ],
  bigIdea:
    "Economic profit subtracts the value of everything the owner gives up, and it is the profit that decides who stays.",
  context:
    "You counted implicit costs for a day at a festival. Now count them for a business.",
  sections: [
    section(
      "two",
      "Two ways to subtract",
      [
        "Hana quit a job that paid $60,000 to open a plant shop. She put in $50,000 of savings that could have earned 4% a year in a bank. In the first year, the shop takes in $200,000 and pays $145,000 in rent, wages, and plants.",
        table(
          "Hana’s first year",
          ["Step", "Accountant", "Economist"],
          [
            ["Revenue", "$200,000", "$200,000"],
            ["Explicit costs", "−$145,000", "−$145,000"],
            ["Pay that she gave up", "not counted", "−$60,000"],
            ["Interest that she gave up (4% of $50,000)", "not counted", "−$2,000"],
            ["Profit", "$55,000", "−$7,000"],
          ],
        ),
        "The accountant sees a healthy shop. The economist sees that Hana would have been $7,000 better off in her old life.",
      ],
      "Implicit costs make the difference.",
    ),
    section(
      "normal",
      "Why zero is fine",
      [
        "If economic profit is zero, the owner earns exactly what her time and money could earn elsewhere. This is a normal profit. She has no reason to leave and nobody else has a reason to rush in. Zero economic profit does not mean that she takes home nothing.",
        table(
          "What the sign says",
          ["Economic profit", "Meaning", "What firms do in the long run"],
          [
            ["Positive", "Better than the next best choice", "New firms enter"],
            ["Zero", "Just as good: a normal profit", "Nothing changes"],
            ["Negative", "Worse than the next best choice", "Firms leave"],
          ],
        ),
        sort(
          "Accounting or economic?",
          "Which kind of profit does each statement describe?",
          ["Accounting profit", "Economic profit"],
          [
            ["It is revenue minus the bills.", 0, "Bills are explicit costs."],
            [
              "It can be negative in a year when the owner takes home money.",
              1,
              "The money may be less than she could earn elsewhere.",
            ],
            [
              "It decides whether new firms enter a market.",
              1,
              "Entrants compare with their next best choice.",
            ],
            [
              "It is never smaller than the other one.",
              0,
              "It leaves out some costs, so it is at least as large.",
            ],
          ],
        ),
      ],
      "Zero economic profit is a normal profit.",
    ),
  ],
  terms: {
    "Accounting profit": "Total revenue minus explicit costs.",
    "Economic profit": "Total revenue minus explicit and implicit costs.",
    "Normal profit":
      "The situation in which economic profit is zero, so that the owner earns as much as in the next best choice.",
  },
  connections: [
    {
      type: "Test yourself",
      title: "Work backward",
      body: "Exam questions often hide one of the numbers.",
      transferQuestion:
        "A shop has an accounting profit of $80,000 and an economic profit of $10,000. What are its implicit costs?",
      feedback:
        "$70,000. The two profits differ only by the implicit costs: 80,000 − 10,000.",
    },
  ],
  sourceIds: ["khan", "fiveable-3", "albert-3"],
});
