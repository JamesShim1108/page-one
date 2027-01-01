import { bank as build, question, stimulus, table } from "../../../kit.js";

const regions = stimulus(
  table(
    "Two regions of one country (made up for practice)",
    ["Region", "People", "Area (sq mi)", "Hospitals", "Average trip to a hospital"],
    [
      ["Coast", "6 million", "3,000", "30", "4 miles"],
      ["Interior", "600,000", "60,000", "6", "55 miles"],
    ],
  ),
);

export const bank = build("2.2", [
  question(
    "environment",
    1,
    "easy",
    "What is carrying capacity?",
    [
      [
        "The number of people that an environment can support without lasting damage",
        null,
      ],
      [
        "The number of people who live on each square mile of a country’s land",
        "This is arithmetic density.",
      ],
      [
        "The number of goods that a port can load or unload in a single day",
        "This concerns shipping.",
      ],
      [
        "The number of children that the average woman has during her life",
        "This is the total fertility rate.",
      ],
    ],
    "B",
    "It links the size of a population to the resources around it.",
    "Consider a limit rather than a count.",
  ),
  question(
    "society",
    1,
    "easy",
    "Why does it cost less for each person to supply water to a dense city than to scattered farms?",
    [
      [
        "City residents drink much less water than farmers do.",
        "The cost depends on the pipes more than on drinking.",
      ],
      ["Each mile of pipe serves more people.", null],
      ["Water in cities does not need to be cleaned.", "It does."],
      ["Cities always have more rain than farms do.", "Rain is unrelated to density."],
    ],
    "A",
    "The cost of a pipe is shared by everyone who lives along it.",
    "Picture one mile of pipe in each place.",
  ),
  question(
    "society",
    1,
    "easy",
    "How does population distribution affect politics in many countries?",
    [
      [
        "Areas with few people have more seats than areas with many.",
        "Seats usually follow the number of people.",
      ],
      [
        "Areas with many people are not allowed to vote.",
        "They vote and often have the most influence.",
      ],
      ["Areas with more people often have more seats.", null],
      [
        "Areas with the most land always choose the leader.",
        "In most systems, people are counted rather than land.",
      ],
    ],
    "D",
    "Seats in a legislature are often divided by population.",
    "Land does not vote. People do.",
  ),
  question(
    "society",
    3,
    "medium",
    "The interior has more hospitals for each person than the coast. Why might its people still have worse access to care?",
    [
      [
        "The interior’s hospitals serve more people each.",
        "Each serves 100,000 people, and each one on the coast serves 200,000.",
      ],
      ["The interior has more people than the coast.", "It has a tenth as many."],
      [
        "The coast’s hospitals are farther apart from one another.",
        "They are much closer together.",
      ],
      ["The hospitals are far from where people live.", null],
    ],
    "A",
    "The average trip is 55 miles. A hospital that is too far away to reach in time helps few people.",
    "Consider the last column.",
    regions,
  ),
  question(
    "society",
    3,
    "medium",
    "What is the best conclusion from the table about population density?",
    [
      ["The coast has 200 times the density of the interior.", null],
      [
        "The coast has 10 times the density of the interior.",
        "It has 10 times the people, but on much less land.",
      ],
      [
        "The coast and the interior have the same density.",
        "The coast has 2,000 people per square mile, and the interior has 10.",
      ],
      [
        "The interior has 20 times the density of the coast.",
        "It has 20 times the area and far fewer people.",
      ],
    ],
    "B",
    "6,000,000 ÷ 3,000 = 2,000, and 600,000 ÷ 60,000 = 10. The first is 200 times the second.",
    "Find both densities before you compare them.",
    regions,
  ),
  question(
    "environment",
    1,
    "medium",
    "Which change would most likely raise the carrying capacity of a farming region?",
    [
      ["A drought that lasts for several years", "This would lower it."],
      ["Soil that is washed away by heavy rain", "This would lower it."],
      [
        "A sudden rise in the number of people",
        "This raises the demand rather than the capacity.",
      ],
      ["Irrigation that makes dry land useful", null],
    ],
    "C",
    "If more land can grow food, the region can support more people.",
    "Separate what the land can support from how many people are there.",
  ),
  question(
    "both-ways",
    3,
    "hard",
    "A city uses more electricity than the suburb beside it, but each person in the city uses less. Which explanation fits both facts?",
    [
      [
        "The people in the city must be hiding how much they use.",
        "Nothing suggests this.",
      ],
      ["The city has many more people, who live in smaller homes.", null],
      [
        "The suburb must have a much larger population than the city.",
        "Then the suburb would probably use more in total.",
      ],
      [
        "The two facts contradict each other, so one of them is incorrect.",
        "A total and an amount for each person can point in different directions.",
      ],
    ],
    "D",
    "Many people multiplied by a small amount can be more than a few people multiplied by a large one.",
    "Total = people × use for each person.",
  ),
  question(
    "environment",
    2,
    "hard",
    "A country’s population moves from the countryside to a few coastal cities. Which pair of effects is most likely?",
    [
      [
        "More pressure on farmland inland, and cleaner water on the coast",
        "Both are the reverse of what is likely.",
      ],
      [
        "Lower rents on the coast, and new hospitals inland",
        "Demand raises rents on the coast, and services inland tend to close.",
      ],
      ["More pollution on the coast, and closing schools inland", null],
      [
        "No change on the coast, and no change inland",
        "Moving people changes both the place that they leave and the place that they reach.",
      ],
    ],
    "B",
    "People add to the demand where they arrive, and they take pupils and customers from the place that they leave.",
    "Trace the effect at each end of the move.",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "both-ways",
    3,
    "medium",
    "Country A has 90 million people and uses 900 units of energy. Country B has 10 million people and uses 300 units. Which statement is true?",
    [
      ["Country A uses more in total, and Country B uses more per person.", null],
      [
        "Country A uses more in total and more per person.",
        "Country A uses 10 units per million people, and Country B uses 30.",
      ],
      [
        "Country B uses more in total and more per person.",
        "300 is less than 900, so Country A has the greater total.",
      ],
      [
        "Both countries use the same amount per person.",
        "Divide each total by the population: the results are 10 and 30.",
      ],
    ],
    "B",
    "900 ÷ 90 = 10, and 300 ÷ 10 = 30 units per million people.",
    "Separate the total from the amount for each person.",
    { bookOnly: true },
  ),
]);
