// Original practice questions for Topic 6.6. t-numbered items belong to the Unit 6
// Practice Test.
import { excerpts } from "../../../excerpts.js";
import { mc, topicBank } from "../../../kit.js";

const T = { stim: excerpts.carnegieWealth };

export const bank = topicBank("6.6", [
  mc(
    "q01",
    "integration",
    "1.A",
    "Which of the following is an example of horizontal integration?",
    3,
    "An oil company buys most of the other oil refiners",
    [
      ["A steel company buys coal mines and a railroad", "This is vertical integration."],
      [
        "A department store sells goods that were made by many firms",
        "This is ordinary retail trade.",
      ],
      [
        "A farmer joins a cooperative to buy seed",
        "This is a group of buyers rather than a company that buys rivals.",
      ],
    ],
    "The company takes over competitors at the same stage of production.",
    "The “coal mines” choice is plausible because it is also a way to grow, but it joins different steps.",
  ),
  mc(
    "q02",
    "integration",
    "1.B",
    "The main advantage of vertical integration for Andrew Carnegie was that it",
    1,
    "lowered the cost of making steel at each step",
    [
      [
        "allowed him to charge more than any other steel maker",
        "He sold steel for less than his rivals did.",
      ],
      [
        "ended strikes in his mills permanently",
        "The Homestead strike occurred at his company.",
      ],
      ["made him a member of the United States Senate", "He did not hold this office."],
    ],
    "He did not have to pay other companies a profit for ore, coal, or transport.",
    "The “charge more” choice is plausible because it is about prices, but his strategy was to undersell.",
  ),
  mc(
    "q03",
    "trusts",
    "1.B",
    "Business leaders formed trusts mainly in order to",
    0,
    "reduce competition within an industry",
    [
      [
        "increase the number of companies in an industry",
        "Trusts reduced the number of rivals.",
      ],
      ["give workers a share of the profits", "Trusts were for owners."],
      ["obey laws that required them to join together", "Laws came to forbid them."],
    ],
    "One board could set prices and output for many companies.",
    "The “increase” choice is plausible because a trust did include many companies, but they acted as one.",
    { kc: ["KC-6.1.I.D"] },
  ),
  mc(
    "q04",
    "trusts",
    "5.B",
    "Which of the following was a response to the growth of trusts?",
    2,
    "The Sherman Antitrust Act",
    [
      ["The Homestead Act", "This law gave land to settlers."],
      ["The Pendleton Act", "This law was about government jobs."],
      ["The Dawes Act", "This law was about reservation land."],
    ],
    "Congress passed it in 1890 to forbid combinations that restrained trade.",
    "The “Pendleton Act” choice is plausible because it was also a reform of the period, but it dealt with the civil service.",
    { r: "causation", kc: ["KC-6.1.I.D"] },
  ),
  mc(
    "q05",
    "trusts",
    "4.B",
    "The rise of the Sears catalog and of department stores is best explained by",
    1,
    "railroads and mass production that created a national market",
    [
      ["a law that closed small shops in towns", "There was no such law."],
      [
        "a fall in the number of goods that American factories made",
        "Output rose quickly.",
      ],
      [
        "the refusal of farm families to buy factory goods",
        "Farm families were major customers of mail-order firms.",
      ],
    ],
    "Goods could be made in large amounts and shipped anywhere on a rail line.",
    "The “small shops” choice is plausible because many small shops did lose business, but this was a result rather than a cause.",
    { kc: ["KC-6.1.I.B.ii"] },
  ),
  mc(
    "q06",
    "defending-and-expanding",
    "5.B",
    "Why did many American business leaders become more interested in Asia and Latin America by the 1890s?",
    3,
    "They wanted new markets and raw materials",
    [
      ["They wanted to reduce trade with other countries", "They wanted to increase it."],
      [
        "They wanted to end immigration from those regions",
        "This was a separate debate.",
      ],
      [
        "They wanted to move their homes away from cities",
        "This has no link with foreign trade.",
      ],
    ],
    "Factories produced more than many leaders thought that Americans could buy.",
    "The “reduce trade” choice is plausible because high tariffs did limit imports, but exporters wanted to sell more abroad.",
    { r: "causation", kc: ["KC-6.1.I.E.i"] },
  ),
  mc(
    "q07",
    "integration",
    "3.B",
    "Which evidence best supports the claim that consolidation lowered prices for buyers?",
    0,
    "The price of kerosene fell as Standard Oil grew",
    [
      [
        "Standard Oil received secret rebates from railroads",
        "This shows how it beat rivals rather than what buyers paid.",
      ],
      [
        "Standard Oil refined about 90 percent of the nation’s oil",
        "This shows its size.",
      ],
      [
        "Rockefeller gave large sums to churches and schools",
        "This concerns giving rather than prices.",
      ],
    ],
    "It links the growth of the company with what customers paid.",
    "The “rebates” choice is plausible because rebates lowered the company’s costs, but they do not show that buyers paid less.",
    { kc: ["KC-6.1.I.D"] },
  ),
  mc(
    "q08",
    "trusts",
    "2.A",
    "In the cartoon “The Bosses of the Senate” (1889), the closed door marked “People’s Entrance” suggests that the artist believed that",
    2,
    "ordinary citizens had lost influence over lawmakers",
    [
      [
        "the Senate chamber was too small for visitors",
        "The cartoon concerns power rather than space.",
      ],
      [
        "senators had asked the public for more advice",
        "The door is shut to the public.",
      ],
      [
        "the trusts wanted ordinary citizens to become senators",
        "The trusts stand in the way.",
      ],
    ],
    "The trusts enter through a wide door of their own, while the public is shut out.",
    "The “too small” choice is plausible because the giants do fill the room, but their size stands for their power.",
    { kc: ["KC-6.1.I.D"] },
  ),
  mc(
    "t01",
    "defending-and-expanding",
    "3.A",
    "Which of the following best states the main claim of the excerpt?",
    1,
    "The rich should use their extra wealth for the good of the community",
    [
      [
        "The rich should leave all of their wealth to their children",
        "Carnegie says that they should provide only moderately for their dependents.",
      ],
      [
        "The government should tax the rich and divide wealth equally among all citizens",
        "He leaves the decision to the wealthy person.",
      ],
      [
        "The poor should decide how the wealth of the nation is spent",
        "He says that the rich know better than the poor how to spend it.",
      ],
    ],
    "He calls extra income “trust funds” that a wealthy person has a duty to manage for others.",
    "The “leave to their children” choice is plausible because he does mention dependents, but he wants them to have only a moderate amount.",
    { ...T, kc: ["KC-6.3.I.B"] },
  ),
  mc(
    "t02",
    "defending-and-expanding",
    "2.C",
    "Carnegie’s position as the owner of a large steel company is most important to an understanding of the excerpt because it",
    3,
    "gave him a reason to present great fortunes as useful to society",
    [
      ["shows that he spoke for the workers in his mills", "He spoke as an owner."],
      [
        "shows that he opposed the growth of large businesses",
        "He built one of the largest.",
      ],
      [
        "shows that he had no experience of giving money away",
        "He gave away much of his fortune.",
      ],
    ],
    "A defense of wealthy givers was also a defense of people like himself.",
    "The “workers” choice is plausible because Carnegie had once been a poor worker, but by 1889 his interests were those of an owner.",
    { ...T, kc: ["KC-6.3.I.B"] },
  ),
  mc(
    "t03",
    "trusts",
    "5.B",
    "Which of the following groups would have been most likely to criticize the ideas in the excerpt?",
    0,
    "Members of labor unions, who wanted higher wages in place of gifts",
    [
      [
        "Social Darwinists, who believed that wealth showed fitness",
        "They shared much of his view of competition.",
      ],
      [
        "Owners of railroads, who had also become very rich",
        "They had similar interests.",
      ],
      [
        "Directors of new universities, who hoped for large donations from the rich",
        "They gained from this type of giving.",
      ],
    ],
    "Union members argued that the money had come from their labor and should have been paid to them.",
    "The “Social Darwinists” choice is plausible because some of them thought that charity helped the unfit, but they agreed that inequality was natural.",
    { ...T, r: "comparison", kc: ["KC-6.1.II.C"], lo: "E" },
  ),
  // Asked only by the shrinking book, and not by any quiz.
  {
    id: "b1",
    s: "defending-and-expanding",
    sub: "1.B",
    lo: "E",
    kc: ["KC-6.1.I.E.i"],
    q: "Andrew Carnegie argued that a rich man should",
    right: "give his fortune away for the public good while he lived",
    at: 0,
    wrong: [
      [
        "leave his whole fortune to his children",
        "Carnegie criticized large inheritances.",
      ],
      [
        "give his fortune to his workers as higher wages",
        "Carnegie chose for himself how the money was spent. His critics said that workers should have had a say.",
      ],
      [
        "pay much higher taxes, set by the government",
        "He praised giving by the wealthy, not a larger role for government.",
      ],
    ],
    why: "He accepted great inequality as the price of progress, and he said that the wealthy should use their fortunes to help the community.",
    d: "The choice about wages also shares the money, but Carnegie wanted to give it through gifts of his own choosing.",
    near: 2,
  },
]);
