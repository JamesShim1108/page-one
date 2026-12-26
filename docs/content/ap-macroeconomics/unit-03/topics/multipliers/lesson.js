import { graph, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("3.2", {
  summary:
    "Spend a dollar, and the economy may grow by four. Follow the dollar to see how.",
  minutes: 11,
  learningGoals: [
    "MOD-2.B Define the multipliers, the MPC, and the MPS, and use them to calculate changes in real GDP.",
  ],
  bigIdea:
    "Spending becomes income, and part of the income is spent again, so AD changes by a multiple of the first change.",
  context: "You know what shifts AD. This topic tells you how far.",
  sections: [
    section(
      "chain",
      "Follow the dollar",
      [
        "The government pays a builder $100 for a bench. The builder now has $100 of income. She spends $80 of it at a store and saves $20. The storekeeper has $80 more and spends $64. And so on.",
        table(
          "Each round is 80% of the last",
          ["Round", "New spending"],
          [
            ["1", "$100.00"],
            ["2", "$80.00"],
            ["3", "$64.00"],
            ["4", "$51.20"],
            ["All of the later rounds", "$204.80"],
            ["Total", "$500.00"],
          ],
        ),
        "The share of an extra dollar that people spend is the marginal propensity to consume, or MPC. Here it is 80 ÷ 100 = 0.8. The share that they save is the marginal propensity to save, or MPS: 0.2. Every extra dollar is spent or saved, so MPC + MPS = 1.",
      ],
      "MPC + MPS = 1.",
    ),
    section(
      "spending",
      "The spending multiplier",
      [
        "Spending multiplier = 1 ÷ MPS = 1 ÷ (1 − MPC). With an MPC of 0.8, it is 1 ÷ 0.2 = 5. So $100 of new spending can raise AD by $500.",
        graph(
          "Slide the MPC, and watch the multiplier",
          "A curve that shows the spending multiplier for each value of the MPC. It rises slowly from about 2 at 0.5 to 5 at 0.8 and then steeply to 10 at 0.9.",
          [0.4, 0.95],
          [0, 14],
          {
            ticks: { x: 0.1, y: 2 },
            axisLabels: { x: "MPC", y: "Multiplier" },
            sliders: [
              { name: "m", label: "MPC", min: 0.5, max: 0.9, step: 0.05, value: 0.8 },
            ],
            functions: [{ expr: "1/(1 - x)", domain: [0.4, 0.92] }],
            points: [{ at: ["m", "1/(1 - m)"], label: "MPC = {m}", position: "nw" }],
          },
        ),
        "It works for any part of spending: C, I, G, or Xn. It works downward too. If investment falls by $100, AD falls by $500.",
      ],
      "1 ÷ MPS.",
    ),
    section(
      "tax",
      "Why a tax cut is weaker",
      [
        "Suppose that the government cuts taxes by $100 in place of buying a bench. People save $20 of it at once, so the first round of spending is only $80. The whole chain is one step shorter.",
        "Tax multiplier = −MPC ÷ MPS. With an MPC of 0.8, it is −0.8 ÷ 0.2 = −4. The minus sign says that a tax cut raises AD and a tax increase lowers it. Transfer payments work like tax cuts.",
        order(
          "How far does AD move?",
          "The MPC is 0.75. Taxes are cut by $40 billion.",
          [
            "Find the MPS: 1 − 0.75 = 0.25.",
            "Ask what changed: taxes, so use the tax multiplier.",
            "Tax multiplier: −0.75 ÷ 0.25 = −3.",
            "Multiply: −3 × (−$40 billion).",
            "AD rises by up to $120 billion.",
          ],
          "The same $40 billion in purchases would raise AD by up to $160 billion.",
        ),
        [
          "Equal amounts do not cancel",
          "If the government raises purchases and taxes by the same $100, AD still rises by $100. The spending multiplier is 5, the tax multiplier is −4, and 5 − 4 = 1. This is the balanced-budget multiplier.",
        ],
      ],
      "Tax multiplier = −MPC ÷ MPS.",
    ),
    section(
      "limits",
      "“Up to”",
      [
        "These are the largest possible effects. In the AD–AS model, part of the shift goes into higher prices and not into output. People also buy imports with some of the money, and that spending leaves the country.",
      ],
      "The formula gives a maximum.",
    ),
  ],
  terms: {
    "Marginal propensity to consume (MPC)":
      "The share of an extra dollar of disposable income that is spent.",
    "Marginal propensity to save (MPS)":
      "The share of an extra dollar of disposable income that is saved.",
    "Spending multiplier":
      "The number by which a change in spending is multiplied to find the largest change in AD: 1 ÷ MPS.",
    "Tax multiplier":
      "The number by which a change in taxes is multiplied to find the largest change in AD: −MPC ÷ MPS.",
    "Disposable income":
      "Income that is left after taxes and with transfer payments added.",
  },
  connections: [
    {
      type: "Work backward",
      title: "How much would it take?",
      body: "The most common exam question gives you the gap and asks for the spending.",
      transferQuestion:
        "Real GDP is $200 billion below full employment, and the MPC is 0.9. What is the smallest rise in government purchases that could close the gap?",
      feedback:
        "The multiplier is 1 ÷ 0.1 = 10. 200 ÷ 10 = $20 billion. It is the smallest, because the multiplier shows the largest possible effect.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
