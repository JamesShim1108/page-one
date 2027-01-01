import { bank as build, question, stimulus, table } from "../../../kit.js";

const lake = stimulus(
  table(
    "A shared lake (made up for practice)",
    ["Year", "Boats", "Total catch (tons)"],
    [
      ["2000", "10", "200"],
      ["2005", "20", "360"],
      ["2010", "35", "420"],
      ["2015", "50", "300"],
      ["2020", "60", "150"],
    ],
  ),
);

export const bank = build("5.1", [
  question(
    "idea",
    1,
    "easy",
    "What does the tragedy of the commons describe?",
    [
      [
        "The careful sharing of a resource under rules that all of its users follow",
        "Rules like these can prevent the problem.",
      ],
      ["The depletion of a shared resource by users who act in their own interest", null],
      [
        "The loss of a private forest to a natural fire that no one could prevent",
        "The resource must be shared, and people must use it up.",
      ],
      [
        "The rise in price of a good that few people want",
        "This concerns a market, and prices usually fall when few people want something.",
      ],
    ],
    "A",
    "Each user keeps the gain and shares the cost, so each one has a reason to take more.",
    "Who receives the gain, and who pays the cost?",
  ),
  question(
    "idea",
    1,
    "medium",
    "Why does a herder add one more cow to a shared pasture that is already full?",
    [
      [
        "The other herders have agreed to share the milk.",
        "Each owner keeps the milk, and this is part of the problem.",
      ],
      [
        "The herder does not know that cows eat grass.",
        "The problem happens even when everyone understands it.",
      ],
      [
        "The extra cow helps the grass to grow back.",
        "It eats grass that is already scarce.",
      ],
      ["The herder keeps all of the gain and bears only part of the cost.", null],
    ],
    "C",
    "The milk belongs to one owner, but the lost grass is shared by all. For one person, the sum looks good.",
    "Compare what the herder gains with what the herder loses.",
  ),
  question(
    "where",
    1,
    "easy",
    "Which resource is most at risk from the tragedy of the commons?",
    [
      ["Fish in the open ocean", null],
      ["A private pond with a locked gate", "The owner can limit the catch."],
      ["A garden behind a family’s house", "One family owns it and pays for any damage."],
      [
        "A forest that is owned by one paper company",
        "The company loses if it cuts too fast.",
      ],
    ],
    "B",
    "Boats from many countries can fish in the open ocean, and no one owner limits them.",
    "Which of the following has no owner?",
  ),
  question(
    "where",
    1,
    "medium",
    "How is air pollution an example of the tragedy of the commons?",
    [
      [
        "Clean air is owned by the factories that use it and sell it.",
        "No one owns the air.",
      ],
      [
        "Factories pay the full cost of the harm that they cause.",
        "If they did, the problem would be much smaller.",
      ],
      ["Each polluter saves money, and everyone else shares the cost.", null],
      [
        "Air cannot be harmed by one factory alone, so no one is at fault.",
        "Even one factory adds pollution. The trouble is that many do so.",
      ],
    ],
    "A",
    "The gain is private and the cost is shared. Here, people put something into the commons and do not take something out.",
    "Who saves money, and who is harmed?",
  ),
  question(
    "idea",
    5,
    "medium",
    "What do the data suggest about the lake after 2010?",
    [
      [
        "The population of fish was growing quickly.",
        "More boats caught fewer fish, so the population was shrinking.",
      ],
      [
        "Fewer people wanted to fish in the lake.",
        "The number of boats rose from 35 to 60.",
      ],
      [
        "Each boat caught more fish than before.",
        "The catch for each boat fell from 12 tons to 2.5.",
      ],
      ["Fish were caught faster than they reproduced.", null],
    ],
    "A",
    "From 2010 to 2020, boats rose from 35 to 60, but the catch fell from 420 tons to 150. More effort for fewer fish is a sign of depletion.",
    "What happened to the catch as the number of boats grew?",
    lake,
  ),
  question(
    "idea",
    6,
    "medium",
    "By how much did the catch per boat change from 2000 to 2020?",
    [
      [
        "It fell by 2.5 tons, from 5.0 to 2.5.",
        "In 2000, each boat caught 200 ÷ 10 = 20 tons.",
      ],
      ["It fell by 17.5 tons, from 20 to 2.5.", null],
      ["It fell by 50 tons, from 200 to 150.", "These are totals for the entire lake."],
      [
        "It rose by 50 boats, from 10 to 60.",
        "This is the change in the number of boats.",
      ],
    ],
    "C",
    "In 2000: 200 ÷ 10 = 20 tons for each boat. In 2020: 150 ÷ 60 = 2.5 tons. 20 − 2.5 = 17.5.",
    "Divide the catch by the number of boats for each year.",
    lake,
  ),
  question(
    "fixes",
    7,
    "medium",
    "Which action would best protect an aquifer that 3,000 farms share?",
    [
      [
        "Asking each farm to pump as much as it can before the others do",
        "This would make the problem worse.",
      ],
      ["Giving each farm a cheaper pump", "Cheaper pumping leads to more use."],
      ["Setting a yearly limit on how much each farm may pump", null],
      [
        "Keeping the water level a secret",
        "People need to know the level in order to manage it.",
      ],
    ],
    "B",
    "A limit keeps the total below the rate at which rain refills the aquifer. A price for each liter could also work.",
    "Which choice reduces the total amount that is taken?",
  ),
  question(
    "fixes",
    7,
    "hard",
    "A village has shared a forest for 300 years without destroying it. What is the most likely reason?",
    [
      ["The villagers set limits and enforce them.", null],
      [
        "The villagers do not need wood from the forest.",
        "They use the forest, so they need something from it.",
      ],
      [
        "No one is allowed to know who cuts trees.",
        "Watching one another helps rules to work.",
      ],
      ["Forests cannot be depleted by people.", "Many have been."],
    ],
    "D",
    "The tragedy comes from open use without rules. Communities that make and enforce their own rules can protect a commons.",
    "What is missing in a commons that fails?",
  ),
]);
