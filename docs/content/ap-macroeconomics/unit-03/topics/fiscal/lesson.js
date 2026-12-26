import { lesson as build, order, section, sketch, sort, table } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "The government can spend, tax, and send checks. Each one moves AD, and none is quick.",
  minutes: 11,
  learningGoals: [
    "POL-1.A Define fiscal policy, and explain and calculate its short-run effects.",
    "POL-1.B Explain why fiscal policy has lags.",
  ],
  bigIdea:
    "Government purchases shift AD directly, taxes and transfers shift it through consumption, and the size of the shift comes from the multiplier.",
  context:
    "Waiting can take years. Here is the first tool for people who would rather not.",
  sections: [
    section(
      "tools",
      "Two tools, two directions",
      [
        "Fiscal policy is the use of government spending and taxes to steer the economy. In the United States, Congress and the president decide on it. The central bank does not.",
        table(
          "Which way to push",
          ["Problem", "Policy", "Purchases", "Taxes", "Transfers", "AD"],
          [
            ["Recessionary gap", "Expansionary", "Raise", "Cut", "Raise", "Right"],
            ["Inflationary gap", "Contractionary", "Cut", "Raise", "Cut", "Left"],
          ],
        ),
        sort(
          "Expansionary, contractionary, or not fiscal?",
          "Look at who acts and what it does to spending.",
          ["Expansionary", "Contractionary", "Not fiscal policy"],
          [
            ["Congress pays for new highways.", 0, "G rises."],
            [
              "The central bank raises an interest rate.",
              2,
              "This is monetary policy, in Unit 4.",
            ],
            ["Income tax rates go up.", 1, "People have less to spend."],
            [
              "Unemployment benefits are extended by 13 weeks.",
              0,
              "Transfers rise, and so does consumption.",
            ],
            ["The government cancels an order for 40 ships.", 1, "G falls."],
          ],
        ),
      ],
      "Recession: spend more or tax less.",
    ),
    section(
      "graph",
      "On the graph",
      [
        sketch(
          "Expansionary fiscal policy closes a recessionary gap",
          "AD₁ crosses SRAS to the left of LRAS at Y₁ and PL₁. AD shifts right to AD₂, which crosses SRAS on LRAS at Yf and PL₂.",
          ["Real GDP", "Price level"],
          [
            ["AD₁", "down", 7, { position: "sw" }],
            ["AD₂", "down", 11, { color: 2, dashed: true }],
            ["SRAS", "up", 0],
            ["LRAS", "vertical", 5.5, { position: "e", color: 4 }],
          ],
          [
            ["AD₁", "SRAS", "", "Y₁", "PL₁", "n"],
            ["AD₂", "SRAS", "", "Yf", "PL₂", "n"],
          ],
        ),
        "The gap closes much sooner than it would by itself. The cost is a higher price level, not a lower one. Compare this with self-adjustment, in which SRAS moved and prices fell.",
      ],
      "Policy moves AD, not SRAS.",
    ),
    section(
      "size",
      "How much?",
      [
        order(
          "Close a gap with purchases, and then with taxes",
          "The gap is $300 billion, and the MPC is 0.75.",
          [
            "Spending multiplier: 1 ÷ 0.25 = 4.",
            "Purchases: 300 ÷ 4 = $75 billion more.",
            "Tax multiplier: −0.75 ÷ 0.25 = −3.",
            "Taxes: 300 ÷ 3 = $100 billion less.",
          ],
          "The tax cut has to be larger, because people save part of it before anyone spends it.",
        ),
        "These are the smallest amounts that could work. The real effect is smaller, because part of the shift goes into prices.",
      ],
      "Gap ÷ multiplier.",
    ),
    section(
      "lags",
      "Why it is late",
      [
        "It takes time to see that there is a recession, because the numbers come out months later. It takes more time to pass a law, and more again to build the road. These delays are called lags. By the time the money is spent, the recession may be over, and the new spending may cause an inflationary gap.",
      ],
      "Recognize, decide, act.",
    ),
  ],
  terms: {
    "Fiscal policy": "The use of government spending and taxes to influence the economy.",
    "Expansionary fiscal policy":
      "Higher purchases or transfers, or lower taxes, meant to raise AD.",
    "Contractionary fiscal policy":
      "Lower purchases or transfers, or higher taxes, meant to lower AD.",
    Lag: "The time between a problem and the effect of the policy that is meant to solve it.",
    "Discretionary policy": "A policy that requires a new decision by the government.",
  },
  connections: [
    {
      type: "Compare",
      title: "Direct and indirect",
      body: "The same number of dollars can do more or less, depending on how it enters the economy.",
      transferQuestion:
        "Which raises AD more: $50 billion for new bridges, or $50 billion in tax cuts? Why?",
      feedback:
        "The bridges. All $50 billion is spent in the first round. With a tax cut, people save part of it first, so the first round is only the MPC times $50 billion.",
    },
  ],
  sourceIds: ["princeton", "fiveable-3", "albert-3"],
});
