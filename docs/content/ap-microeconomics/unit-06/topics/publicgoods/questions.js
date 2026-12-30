import { bank as build, question, stimulus, table } from "../../../kit.js";

const kinds = stimulus(
  table(
    "Four goods",
    ["Good", "Rival?", "Excludable?"],
    [
      ["W", "Yes", "Yes"],
      ["X", "Yes", "No"],
      ["Y", "No", "Yes"],
      ["Z", "No", "No"],
    ],
  ),
);

export const bank = build("6.3", [
  question(
    "traits",
    1,
    "easy",
    "What makes a good a public good?",
    [
      ["The government pays for it.", "Governments also provide private goods."],
      ["It is neither rival nor excludable.", null],
      ["It is free to use.", "A free sandwich is still a private good."],
      ["Everyone in the public wants it.", "Popular goods can be private."],
    ],
    "A",
    "One person’s use takes nothing from others, and no one can be kept out.",
    "Ask the two questions.",
  ),
  question(
    "traits",
    2,
    "easy",
    "Which good could be a fishing ground in the open ocean?",
    [
      ["W", "No one can be kept out of the open ocean."],
      ["Y", "A fish that is caught is gone for others."],
      ["Z", "Is there less for you after I catch a fish?"],
      ["X", null],
    ],
    "B",
    "Fish are rival, and the open ocean is not excludable.",
    "Can people be kept out? Is a caught fish still there?",
    kinds,
  ),
  question(
    "traits",
    2,
    "medium",
    "Which good will private firms probably not offer, although people want it?",
    [
      ["Z", null],
      ["X", "People will take it without any firm."],
      ["Y", "Firms can charge for it, as for a streaming service."],
      ["W", "Firms can charge for it, as for shoes."],
    ],
    "D",
    "It is a public good, so people can use it without paying.",
    "In which case can no one be made to pay, and nothing is used up?",
    kinds,
  ),
  question(
    "rider",
    1,
    "medium",
    "Why do private firms make too few public goods?",
    [
      ["Public goods cost too much to produce.", "Some are cheap."],
      ["People do not value public goods.", "They do, but they do not want to pay."],
      ["Firms cannot make users pay for them.", null],
      ["The law gives this task to the government.", "The reason comes before any law."],
    ],
    "D",
    "People who can enjoy a good without paying have a reason not to pay.",
    "What happens when the volunteer knocks on the door?",
  ),
  question(
    "commons",
    3,
    "medium",
    "Any farmer may let cows graze on a village field at no cost. What is most likely to happen?",
    [
      [
        "Too few cows graze there, because no one owns the field.",
        "Each farmer gains from one more cow.",
      ],
      [
        "The right number of cows graze there, because farmers know the field.",
        "Each one ignores the cost to others.",
      ],
      [
        "Farmers build a fence at their own cost and share it.",
        "Who would pay if others could ride free?",
      ],
      [
        "Too many cows graze there, because each farmer ignores the harm to others.",
        null,
      ],
    ],
    "A",
    "The gain goes to one farmer, and the loss of grass is shared by all.",
    "Who gains from one more cow, and who loses?",
  ),
  question(
    "rider",
    3,
    "medium",
    "Each of 200 families in a valley values a warning siren at $30. The siren costs $4,000. A company offers to build it if enough families pay. Few do. What is the best description?",
    [
      [
        "The siren should not be built, because few pay.",
        "Add up what it is worth to all.",
      ],
      ["The siren is worth it, but people ride free.", null],
      ["The company’s price is above the total value.", "200 × 30 = $6,000."],
      [
        "The families do not know what the siren is worth.",
        "They know, and they have another reason not to pay.",
      ],
    ],
    "D",
    "Its total value is $6,000, more than its cost of $4,000.",
    "Compare the total value with the cost.",
  ),
  question(
    "traits",
    1,
    "medium",
    "Why is a public library book a private good in the economic sense?",
    [
      ["Libraries often belong to private people.", "Most belong to cities."],
      [
        "Books are sold in private stores as well.",
        "Who sells the good does not matter.",
      ],
      ["It is lent to one card holder at a time.", null],
      ["Reading is a private activity.", "This is not one of the two questions."],
    ],
    "B",
    "It is rival and excludable, although the government provides it for free.",
    "Ask the two questions about one copy of the book.",
  ),
  question(
    "commons",
    3,
    "hard",
    "A government wants to stop the overuse of a lake. Which plan does not change the incentive of a single fisher?",
    [
      ["A yearly festival at the lake", null],
      ["A fee for each fish that is caught", "Each additional fish now costs something."],
      ["Selling the lake to one owner", "The owner gains from saving fish."],
      [
        "A limit on the number of fish that each boat may catch",
        "This stops the boats that take the most.",
      ],
    ],
    "C",
    "It leaves the gain and the cost of one more fish as they were.",
    "Which plan changes nothing about one more fish?",
  ),
]);
