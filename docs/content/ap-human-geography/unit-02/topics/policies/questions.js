import { bank as build, question } from "../../../kit.js";

export const bank = build("2.7", [
  question(
    "three-kinds",
    1,
    "easy",
    "What is the goal of a pronatalist policy?",
    [
      ["To raise the birth rate", null],
      ["To lower the birth rate", "This is the goal of an antinatalist policy."],
      ["To raise the number of immigrants", "This is an immigration policy."],
      ["To lower the number of older people", "No such policy is meant here."],
    ],
    "B",
    "“Natal” is about birth, and “pro” means “for.”",
    "Break the word into parts.",
  ),
  question(
    "three-kinds",
    1,
    "easy",
    "Which is an example of an antinatalist policy?",
    [
      ["Long paid leave for new parents", "This makes it easier to have children."],
      ["Free child care for every family", "This makes it easier to have children."],
      ["Free birth control and fines for a third child", null],
      ["Special visas for foreign engineers", "This concerns immigration."],
    ],
    "A",
    "It makes births less likely and larger families more costly.",
    "Ask if the policy would lead to more children or fewer.",
  ),
  question(
    "china",
    1,
    "easy",
    "Which was an unintended effect of China’s one-child policy?",
    [
      ["Fewer births in the cities", "This was the goal."],
      ["A shortage of women", null],
      ["Slower population growth", "This was the goal."],
      ["More births in rural areas than before 1980", "Births fell there as well."],
    ],
    "C",
    "Many families wanted their only child to be a boy.",
    "“Unintended” means that it was not the aim.",
  ),
  question(
    "three-kinds",
    1,
    "medium",
    "Which country is most likely to adopt a pronatalist policy?",
    [
      [
        "One with a fertility rate of 5.4 and very few jobs",
        "It has more young people than it can employ.",
      ],
      [
        "One with a fertility rate of 4.1 and little farmland",
        "It would more likely want fewer births.",
      ],
      [
        "One with a fertility rate of 2.9 and very crowded schools",
        "It already has more children than it has room for.",
      ],
      ["One with a fertility rate of 1.2 and few young workers", null],
    ],
    "C",
    "It is far below replacement level, and there will be too few workers to support the old.",
    "Compare each fertility rate with 2.1.",
  ),
  question(
    "china",
    3,
    "medium",
    "China allowed two children in 2016, but the number of births continued to fall. What is the best explanation?",
    [
      ["Couples had already come to want small families, partly because of cost.", null],
      [
        "Couples had not been told that the rule had changed in their area.",
        "The change was widely known.",
      ],
      [
        "The government had secretly kept the old limit in all large cities.",
        "Nothing supports this.",
      ],
      [
        "Most couples in China had already had three or more children by 2016.",
        "Most city couples had one.",
      ],
    ],
    "B",
    "City life, high costs, and habit now keep families small without a rule.",
    "Determine what else affects how many children people have.",
  ),
  question(
    "write-it",
    1,
    "medium",
    "A country gives visas to workers aged 20 to 35. How will this most likely change its population?",
    [
      [
        "It will become older, because workers retire.",
        "They will not retire for decades.",
      ],
      ["It will become smaller, because workers leave.", "The policy brings people in."],
      ["It will become younger and larger.", null],
      [
        "It will not change, because migrants are not counted.",
        "They are part of the population.",
      ],
    ],
    "A",
    "The migrants add young adults, and many of them will have children.",
    "Consider size and age separately.",
  ),
  question(
    "write-it",
    1,
    "hard",
    "Which response best explains an unintended effect of a population policy?",
    [
      [
        "Singapore wanted fewer births, so it asked families to stop at two children.",
        "This is the goal and the tool, with no effect.",
      ],
      [
        "Singapore’s campaign worked so well that it later had to pay people to have children.",
        null,
      ],
      [
        "Singapore’s policy had many effects, and some of them were not intended by the leaders.",
        "This names no effect.",
      ],
      [
        "Singapore is a small and wealthy country in Southeast Asia with a low birth rate.",
        "This describes the place.",
      ],
    ],
    "D",
    "It gives a result that the leaders did not plan: births fell too far.",
    "Identify a specific result that went against the plan.",
  ),
  question(
    "china",
    5,
    "hard",
    "How could a national policy of one child for each family have different effects at the local scale?",
    [
      [
        "National policies can never have any effect at the local scale.",
        "They act on local families.",
      ],
      [
        "The effects are the same everywhere, because the law is the same.",
        "Laws are applied differently, and places differ.",
      ],
      [
        "Local effects happen only in the capital, where laws are made.",
        "The law applied across the country.",
      ],
      ["Rural families who needed sons for farm work might resist it more.", null],
    ],
    "B",
    "The need for labor, the wish for a son, and how strictly officials enforced the rule all varied from place to place.",
    "Determine how life in a village differs from life in a city.",
  ),
]);
