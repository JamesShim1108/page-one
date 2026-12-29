import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("4.9", {
  summary:
    "Who steers the economy, with what tools, and why people disagree about how hard to turn the wheel.",
  minutes: 9,
  learningGoals: [
    "4.9.A Describe different political ideologies on the role of government in regulating the marketplace.",
    "4.9.B Explain how political ideologies vary on the government’s role in regulating the marketplace.",
  ],
  bigIdea:
    "Fiscal policy is taxing and spending, and elected leaders set it. Monetary policy is interest rates and the money supply, and the Federal Reserve sets it.",
  context:
    "Mixing up fiscal and monetary policy is the most common mistake in this topic. Link each one with who does it.",
  sections: [
    section(
      "marketplace",
      "How much should government regulate?",
      [
        table(
          "Three views of the marketplace",
          ["Ideology", "View of regulation", "Reason"],
          [
            [
              "Liberal",
              "More",
              "Markets can harm workers, buyers, and the environment, and they can leave some people behind.",
            ],
            [
              "Conservative",
              "Less",
              "Rules and taxes raise costs and slow growth, which hurts everyone.",
            ],
            [
              "Libertarian",
              "Very little",
              "The government should protect property and free trade between willing people, and stop there.",
            ],
          ],
        ),
        "Suppose that a state thinks about a rule for delivery apps. It would require them to pay drivers by the hour. A liberal may see fair pay. A conservative may see higher prices and fewer jobs. A libertarian may say that the driver and the app should make their own deal.",
      ],
      "Liberal: more. Conservative: less. Libertarian: almost none.",
    ),
    section(
      "fiscal-monetary",
      "Fiscal and monetary.",
      [
        table(
          "Two sets of tools",
          ["Part", "Fiscal policy", "Monetary policy"],
          [
            ["Who", "Congress and the president", "The Federal Reserve (the Fed)"],
            ["Tools", "Taxes and spending", "Interest rates and the money supply"],
            [
              "In a recession",
              "Cut taxes or spend more",
              "Lower interest rates, so that borrowing is cheap",
            ],
            [
              "When prices rise too fast",
              "Raise taxes or spend less",
              "Raise interest rates, so that borrowing is costly",
            ],
          ],
        ),
        image(
          "economy-levers",
          "Two levers side by side. The left lever, fiscal policy, is held by hands labeled Congress and the president, and its two settings are taxes and spending. The right lever, monetary policy, is held by a hand labeled the Federal Reserve, and its settings are interest rates and money supply. Both levers connect to one wheel labeled the economy.",
          "Two levers turn the same wheel, and different people hold them.",
          [
            "The president wants lower interest rates. Can the president order the Fed to cut them?",
            "No. The Fed is an independent agency. A president names the members of its board, with the Senate’s consent, but does not set its rates.",
          ],
        ),
        sort(
          "Fiscal or monetary?",
          "Ask who is acting.",
          ["Fiscal", "Monetary"],
          [
            ["Congress sends each adult a check.", 0, "This is government spending."],
            [
              "The Fed raises a key interest rate.",
              1,
              "The Fed is acting on interest rates.",
            ],
            ["The president signs a tax cut.", 0, "Taxes are fiscal."],
            [
              "The Fed buys bonds to put more money into banks.",
              1,
              "This raises the money supply.",
            ],
            ["Congress pays for new bridges in a recession.", 0, "This is spending."],
          ],
        ),
        [
          "Why is the Fed independent?",
          "The law gives the Fed two goals: as many jobs as possible, and stable prices. Low rates are popular before an election, but they can make prices rise later. Independence lets the Fed make unpopular choices.",
        ],
      ],
      "Fiscal: Congress and the president. Monetary: the Fed.",
    ),
    section(
      "keynes-supply",
      "Two theories of fiscal policy.",
      [
        table(
          "When the economy slows",
          ["Part", "Keynesian", "Supply-side"],
          [
            [
              "Problem",
              "People and firms are not buying enough",
              "People and firms have too little reason to work and invest",
            ],
            [
              "Answer",
              "Government should spend more, or cut taxes, so that people buy",
              "Government should cut taxes and rules, so that firms make more",
            ],
            ["Helps first", "Buyers (demand)", "Producers and investors (supply)"],
            ["More often favored by", "Liberals", "Conservatives"],
          ],
        ),
        order(
          "Follow the Keynesian argument",
          "Put the steps in order.",
          [
            "A recession begins, and people stop spending.",
            "The government pays workers to repair roads.",
            "The workers spend their pay at local shops.",
            "The shops hire more people to keep up.",
          ],
          "The supply-side argument would start in another place: a tax cut leads a firm to open a new plant, which hires workers.",
        ),
        [
          "Both sides can cut taxes",
          "A Keynesian may support a tax cut in a recession so that people will spend. A supply-side thinker supports it so that people will work, save, and invest. Look at the reason and not only at the policy.",
        ],
      ],
      "Keynesian: help people buy. Supply-side: help firms produce.",
    ),
  ],
  terms: {
    "Fiscal policy": "The use of taxes and government spending to affect the economy.",
    "Monetary policy":
      "The use of interest rates and the money supply to affect the economy.",
    "Federal Reserve":
      "The independent agency that sets monetary policy. It is often called the Fed.",
    "Keynesian economics":
      "The theory that the government should raise demand in a slow economy by spending more or taxing less.",
    "Supply-side economics":
      "The theory that lower taxes and fewer rules lead firms to produce more, which helps the whole economy.",
    Recession: "A period when the economy shrinks and people lose jobs.",
    Inflation: "A general rise in prices.",
  },
  connections: [
    {
      type: "Exam practice",
      title: "Smith and the delivery app",
      body: "Go back to the rule that would make delivery apps pay by the hour. You are writing an argument essay against it.",
      transferQuestion: "How could you use The Wealth of Nations as evidence?",
      feedback:
        "You could say that Smith saw competition as the force that sets fair terms. If one app pays too little, drivers can move to a rival. A strong essay would also face the other side: Smith warned that firms may act together, so the argument depends on real competition among apps.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4", "wealth-of-nations"],
});
