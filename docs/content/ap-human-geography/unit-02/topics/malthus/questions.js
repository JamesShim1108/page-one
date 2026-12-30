import { bank as build, question, stimulus, table } from "../../../kit.js";

const food = stimulus(
  table(
    "Population and grain in one country (made up for practice)",
    [
      "Year",
      "Population (millions)",
      "Grain harvest (million tons)",
      "Land in grain (million acres)",
    ],
    [
      ["1960", "40", "8", "10"],
      ["1990", "70", "21", "11"],
      ["2020", "90", "36", "11"],
    ],
  ),
);

export const bank = build("2.6", [
  question(
    "malthus",
    1,
    "easy",
    "What did Malthus predict?",
    [
      ["Food production would grow faster than population.", "He predicted the reverse."],
      [
        "Population would stop growing once people moved to cities.",
        "He did not make this argument.",
      ],
      ["Population would grow faster than the food supply.", null],
      [
        "New technology would allow the population to grow forever.",
        "This is closer to his critics.",
      ],
    ],
    "A",
    "He thought that people multiply while food only adds.",
    "Remember which one doubles.",
  ),
  question(
    "critics",
    1,
    "easy",
    "Which idea belongs to Ester Boserup?",
    [
      [
        "Famine and disease are needed to limit population.",
        "This is closer to Malthus.",
      ],
      ["A growing population leads people to farm better.", null],
      ["Governments should limit the number of births.", "She did not argue for this."],
      [
        "The world’s supply of water will run out first.",
        "This is a neo-Malthusian concern.",
      ],
    ],
    "A",
    "She argued that need leads to invention.",
    "She turned Malthus around.",
  ),
  question(
    "malthus",
    1,
    "easy",
    "Which would Malthus call a positive check on population?",
    [
      ["A famine", null],
      ["Later marriage", "This is a preventive check, because it lowers births."],
      ["A new type of wheat", "This increases the food supply."],
      ["A payment to new parents", "This would raise the birth rate."],
    ],
    "B",
    "Positive checks raise the death rate.",
    "“Positive” does not mean “good” here. It means that something happens to cut the numbers.",
  ),
  question(
    "critics",
    3,
    "medium",
    "Do the data support Malthus’s prediction?",
    [
      [
        "Yes, because the population of the country more than doubled.",
        "Growth alone does not support him. Food must fall behind.",
      ],
      [
        "Yes, because the land in grain hardly changed.",
        "The same land produced far more.",
      ],
      [
        "No, because the population stopped growing after 1990.",
        "It went from 70 million to 90 million.",
      ],
      ["No, because the harvest grew faster than the population.", null],
    ],
    "B",
    "Grain rose from 0.2 to 0.4 tons for each person.",
    "Divide the grain by the people in each year.",
    food,
  ),
  question(
    "critics",
    3,
    "medium",
    "What do the data suggest about how the harvest grew?",
    [
      [
        "Farmers cleared a great deal of new land.",
        "The land grew by only 1 million acres.",
      ],
      ["Farmers got more grain from each acre.", null],
      [
        "The country bought most of its grain from abroad.",
        "The table shows the country’s own harvest.",
      ],
      [
        "Fewer people in the country were eating grain.",
        "The table does not show who ate it.",
      ],
    ],
    "A",
    "The yield went from 0.8 tons an acre to more than 3.",
    "Compare the harvest with the land.",
    food,
  ),
  question(
    "today",
    1,
    "medium",
    "How does a neo-Malthusian differ from Malthus?",
    [
      [
        "A neo-Malthusian believes that population growth is always good.",
        "Both worry about growth.",
      ],
      [
        "A neo-Malthusian believes that technology has ended hunger.",
        "They doubt that technology can solve the problem for long.",
      ],
      [
        "A neo-Malthusian worries about water, energy, and forests, and not only food.",
        null,
      ],
      [
        "A neo-Malthusian believes that only wealthy countries should have children.",
        "This is not part of the theory.",
      ],
    ],
    "B",
    "The basic idea is the same, but the list of limits is longer.",
    "“Neo” means new. Determine what was added.",
  ),
  question(
    "today",
    1,
    "hard",
    "A country exports grain while some of its own people go hungry. Whose argument does this best support?",
    [
      [
        "Critics who say that hunger comes from poverty and not from a lack of food",
        null,
      ],
      [
        "Malthus, who said that population would outgrow the supply of food",
        "There is enough food to sell abroad.",
      ],
      [
        "Boserup, who said that people improve their farming when they need to",
        "The case concerns who receives the food rather than how it is grown.",
      ],
      [
        "Neo-Malthusians, who say that the planet will soon run short of resources",
        "Nothing in the case shows a shortage.",
      ],
    ],
    "B",
    "The food exists, but the hungry cannot afford it.",
    "Ask if the problem is how much there is or who can buy it.",
  ),
  question(
    "critics",
    1,
    "hard",
    "Which two changes that Malthus did not foresee best explain why his prediction has not come true?",
    [
      ["Longer wars and more epidemics", "He expected these to limit population."],
      ["Warmer summers and larger oceans", "These do not explain the food supply."],
      [
        "Larger families and smaller farms",
        "These would make his prediction more likely.",
      ],
      ["Higher crop yields and smaller families", null],
    ],
    "C",
    "Food grew faster than he expected, and population grew more slowly than he feared.",
    "His theory has two sides. Find a change on each one.",
  ),
]);
