import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.1", {
  summary:
    "Two drivers share one car. When they steer the same way, it goes fast. When they do not, watch the interest rate.",
  minutes: 9,
  learningGoals: [
    "POL-1.F Explain how fiscal and monetary policy work together, and what they do to output, prices, and interest rates.",
  ],
  bigIdea:
    "Both policies move AD, but expansionary fiscal policy raises interest rates, and expansionary monetary policy lowers them.",
  context:
    "You have met the government’s tool and the central bank’s tool. Now use both at once.",
  sections: [
    section(
      "same",
      "Pushing together",
      [
        table(
          "Two tools for each gap",
          ["Gap", "Fiscal policy", "Monetary policy", "AD"],
          [
            [
              "Recessionary",
              "Raise purchases or cut taxes",
              "Lower interest rates",
              "Right",
            ],
            [
              "Inflationary",
              "Cut purchases or raise taxes",
              "Raise interest rates",
              "Left",
            ],
          ],
        ),
        "In a deep recession, both can push AD to the right. Output and the price level rise, and unemployment falls. Each one can be smaller than it would have to be alone.",
      ],
      "Both work through AD.",
    ),
    section(
      "rates",
      "What happens to interest rates",
      [
        "A government that spends more than it collects has to borrow. In the loanable funds market, demand shifts right, and the real interest rate rises. When output rises, people also need more money, and this pushes the nominal rate up.",
        "A central bank that wants to raise AD lowers interest rates. That is how its policy works.",
        "So if both are expansionary, AD surely shifts right, and the change in interest rates is indeterminate. One pushes rates up, and the other pushes them down.",
        sort(
          "What happens to AD and to interest rates?",
          "Take each policy alone, and then compare.",
          [
            "AD rises, rates unclear",
            "AD falls, rates unclear",
            "Rates rise, AD unclear",
            "Rates fall, AD unclear",
          ],
          [
            [
              "Tax cuts, and lower rates from the central bank",
              0,
              "Both raise AD. They push rates in opposite directions.",
            ],
            [
              "Tax cuts, and a central bank that fights inflation",
              2,
              "Both raise rates. They push AD in opposite directions.",
            ],
            [
              "Spending cuts, and a central bank that raises rates",
              1,
              "Both lower AD. Spending cuts push rates down.",
            ],
            [
              "Spending cuts, and a central bank that lowers rates",
              3,
              "Both lower rates. They push AD in opposite directions.",
            ],
          ],
        ),
      ],
      "One answer is sure, and one is not.",
    ),
    section(
      "mix",
      "Why the mix matters",
      [
        "Two mixes can lead to the same AD and leave a country in different places. With loose fiscal policy and tight monetary policy, interest rates are high, so firms invest less. With tight fiscal policy and loose monetary policy, rates are low, and firms invest more. Years later, the second country has more capital.",
        order(
          "Work out a policy mix",
          "The government raises spending, and the central bank raises interest rates.",
          [
            "Fiscal policy alone: AD right, interest rates up.",
            "Monetary policy alone: AD left, interest rates up.",
            "Compare interest rates: both say up, so they rise.",
            "Compare AD: one right and one left, so it is indeterminate.",
            "Investment falls, because interest rates are higher.",
          ],
          "Do the two policies on separate lines. Mixing them in your head is where mistakes happen.",
        ),
      ],
      "Same AD, different investment.",
    ),
  ],
  terms: {
    "Policy mix": "The combination of fiscal and monetary policy at one time.",
    "Stabilization policy":
      "Fiscal or monetary policy that aims to keep output near full employment and prices steady.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two policies, two sentences",
      body: "Give each policy its own sentence before you combine them.",
      transferQuestion:
        "Congress raises income taxes, and the central bank lowers interest rates. What happens to investment?",
      feedback:
        "The tax increase lowers government borrowing, so real interest rates fall. The central bank lowers rates too. Both lower rates, so investment rises. The effect on AD as a whole is indeterminate.",
    },
  ],
  sourceIds: ["princeton", "fiveable-5", "albert-5"],
});
