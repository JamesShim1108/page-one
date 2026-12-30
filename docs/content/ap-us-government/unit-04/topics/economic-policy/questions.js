import { bank as build, question, quote } from "../../../kit.js";

const smithHand = quote(
  "By pursuing his own interest, he frequently promotes that of the society more effectually than when he really intends to promote it.",
  "Adam Smith, The Wealth of Nations (1776)",
);

export const bank = build("4.9", [
  question(
    "fiscal-monetary",
    1,
    "easy",
    "Who sets monetary policy in the United States?",
    [
      ["Congress and the president", "They set fiscal policy."],
      ["The Department of the Treasury", "It collects taxes and pays bills."],
      ["The Federal Reserve", null],
      ["The governors of the states", "They have no role in it."],
    ],
    "A",
    "The Fed is an independent agency that acts through interest rates and the money supply.",
    "Congress controls taxes and spending. Who controls interest rates?",
  ),
  question(
    "fiscal-monetary",
    1,
    "easy",
    "Which is an example of fiscal policy?",
    [
      ["Congress cuts the income tax.", null],
      ["The Fed raises interest rates.", "This is a tool of the Fed, so it is monetary."],
      ["The Fed buys government bonds.", "This is monetary policy."],
      ["A bank lowers the fee on its accounts.", "This is a private choice."],
    ],
    "B",
    "Fiscal policy is taxing and spending by elected leaders.",
    "Look for a tax or for spending.",
  ),
  question(
    "keynes-supply",
    1,
    "medium",
    "A recession begins. Which plan would a Keynesian most likely support?",
    [
      [
        "Cutting public spending at once to balance the budget",
        "This would lower demand further.",
      ],
      [
        "Ending most rules on banks so that they can invest",
        "This is closer to a supply-side plan.",
      ],
      [
        "Waiting for prices to fall until firms hire again",
        "Keynesians call for the government to act.",
      ],
      ["Spending more on public works to create jobs", null],
    ],
    "B",
    "New jobs give people money to spend, which raises demand.",
    "Determine which plan puts money into the hands of buyers.",
  ),
  question(
    "keynes-supply",
    1,
    "medium",
    "“When we tax investors less, they build more factories, and the factories hire more people.” Which theory does this speaker hold?",
    [
      ["Keynesian economics", "It stresses demand and government spending."],
      ["Supply-side economics", null],
      [
        "Monetary policy",
        "This is a set of tools, and the speaker is not talking about them.",
      ],
      ["Equality of outcome", "The speaker does not call for equal results."],
    ],
    "A",
    "The benefit begins with those who produce and then reaches workers.",
    "Notice who receives help first.",
  ),
  question(
    "marketplace",
    1,
    "medium",
    "A city wants to require that all food trucks close by 10 p.m. Which response is most typical of a libertarian?",
    [
      [
        "“The rule is good if it gives trucks and restaurants the same hours.”",
        "This accepts regulation in the name of equality.",
      ],
      [
        "“The state should write this rule, and not the city.”",
        "A libertarian would object at either level.",
      ],
      ["“If a cook wants to sell and a customer wants to buy, let them.”", null],
      [
        "“The national government should set one closing time for the whole country.”",
        "This calls for more government.",
      ],
    ],
    "B",
    "Libertarians want the government to protect voluntary trade, and to do little more.",
    "Identify the answer that leaves the choice to the two people involved.",
  ),
  question(
    "fiscal-monetary",
    1,
    "medium",
    "Prices are rising quickly. What is the Fed most likely to do?",
    [
      ["Raise interest rates", null],
      ["Raise income taxes", "Only Congress can do this."],
      ["Lower interest rates", "This would lead people to borrow and spend more."],
      [
        "Cut spending on defense and highways",
        "Congress and the president decide on spending.",
      ],
    ],
    "C",
    "Costly loans lead people and firms to spend less, and this slows the rise in prices.",
    "Cross out what the Fed cannot do. Then think about what slows spending.",
  ),
  question(
    "marketplace",
    4,
    "hard",
    "Which policy position could best be supported with this passage?",
    [
      [
        "The government should decide which goods firms may produce.",
        "Smith says that private choices often serve society.",
      ],
      [
        "The government should make firms give their profits to charity.",
        "He says that intending good often does less than seeking one’s own interest.",
      ],
      ["The government should regulate firms lightly and let them seek profit.", null],
      [
        "The government should have no duties of any kind, not even courts or an army.",
        "Smith gave it duties, and the passage does not say this.",
      ],
    ],
    "D",
    "If self-interest often helps society, there is less reason for the government to direct it.",
    "“Frequently” is not “always.” Choose a position that is not extreme.",
    smithHand,
  ),
  question(
    "keynes-supply",
    5,
    "hard",
    "Two senators both vote for a tax cut in a recession. Senator A is a Keynesian, and Senator B holds supply-side views. Which pair of reasons fits?",
    [
      [
        "A wants to reward investors, and B wants families to buy more goods.",
        "These are reversed.",
      ],
      ["A wants families to buy more goods, and B wants firms to invest more.", null],
      [
        "Both want to lower the interest rates that banks charge on loans.",
        "This is the work of the Fed.",
      ],
      [
        "Both want to shrink the money supply so that prices will not rise.",
        "This is monetary policy.",
      ],
    ],
    "A",
    "A cares about demand, and B cares about supply.",
    "Match demand with buyers and supply with producers.",
  ),
]);
