import { bank as build, question, stimulus, table } from "../../../kit.js";

const ages = stimulus(
  table(
    "Percent of the population in each age group (made up for practice)",
    ["Country", "0–14", "15–64", "65 and over"],
    [
      ["Dova", "42", "55", "3"],
      ["Elan", "19", "66", "15"],
      ["Fira", "12", "59", "29"],
    ],
  ),
);

export const bank = build("2.3", [
  question(
    "how-to-read",
    3,
    "easy",
    "What does a very wide base on a population pyramid show?",
    [
      ["Many older people", "Older people are at the top."],
      ["Many children", null],
      [
        "A large country with many cities",
        "The shape does not show the size of the country.",
      ],
      ["More men than women", "This is shown by comparing the two sides."],
    ],
    "C",
    "The base holds the youngest age groups.",
    "Start at the bottom, where the ages are lowest.",
  ),
  question(
    "sex-ratio",
    1,
    "easy",
    "What is the sex ratio of a population?",
    [
      ["The number of males for every 100 females", null],
      ["The number of births for every 1,000 people", "This is the crude birth rate."],
      ["The number of children for every woman", "This is the total fertility rate."],
      [
        "The number of workers for every retired person",
        "This is related to the dependency ratio.",
      ],
    ],
    "C",
    "A ratio above 100 means that there are more males than females.",
    "Identify the choice that compares two sexes.",
  ),
  question(
    "use-it",
    3,
    "easy",
    "A country’s pyramid has a wide base. Which need is most likely to increase first?",
    [
      ["Nursing homes", "These are for a country with many older people."],
      ["Pensions for retired workers", "Few people are old enough to retire."],
      ["Ships for its navy", "Age structure does not lead to this."],
      ["Elementary schools", null],
    ],
    "B",
    "The large group of young children will soon be old enough for school.",
    "Move the widest bars up by five years.",
  ),
  question(
    "how-to-read",
    3,
    "medium",
    "Which country most likely has a constrictive pyramid?",
    [
      [
        "Dova, because 42 percent of its people are children",
        "This makes a wide base, which is expansive.",
      ],
      [
        "Elan, because 66 percent of its people are of working age",
        "Its base is not far from the size of the groups above it.",
      ],
      ["Fira, because it has more older people than children", null],
      [
        "Dova and Fira, because both have few people of working age",
        "The share of children decides the base, and the two are opposites.",
      ],
    ],
    "B",
    "A constrictive pyramid has a base that is narrower than its middle.",
    "Compare the youngest group with the ones above it.",
    ages,
  ),
  question(
    "use-it",
    3,
    "medium",
    "Which problem is Fira most likely to face in the next 20 years?",
    [
      ["Too few schools for its children", "Only 12 percent of its people are children."],
      ["Too few workers to replace those who retire", null],
      [
        "Too many young adults who cannot find a first job",
        "The groups that are about to start work are small.",
      ],
      [
        "A rapid rise in the number of births",
        "With few young people, there will be few parents.",
      ],
    ],
    "C",
    "The children who will become workers are far fewer than the people who are leaving work.",
    "Move each group up by 20 years.",
    ages,
  ),
  question(
    "sex-ratio",
    3,
    "medium",
    "A Persian Gulf city has three men for every woman between the ages of 25 and 45. What is the best explanation?",
    [
      [
        "Women in the city have a very short life expectancy.",
        "This would not affect only these ages.",
      ],
      [
        "Many more boys than girls were born there 25 to 45 years ago.",
        "Sex ratios at birth are never close to 300.",
      ],
      [
        "A war in the city killed most of the women of this age.",
        "Wars more often reduce the number of men.",
      ],
      [
        "Men have moved there from other countries to work, without bringing their families.",
        null,
      ],
    ],
    "B",
    "Construction and oil jobs draw men of working age from other countries.",
    "When only working ages are unbalanced, think of migration.",
  ),
  question(
    "how-to-read",
    3,
    "hard",
    "A student sees one pyramid with a wide base and writes, “This country’s birth rate is rising.” What is the error in the claim?",
    [
      ["One pyramid shows a single moment and not a change over time.", null],
      [
        "A wide base means that the birth rate has been very low for years.",
        "A wide base suggests a high birth rate.",
      ],
      [
        "Pyramids do not show anything about births or young children.",
        "The base reflects recent births.",
      ],
      [
        "Birth rates can be found only by asking each family in the country.",
        "Rates are estimated in many ways.",
      ],
    ],
    "B",
    "The base suggests a high birth rate. To say that it is rising, you need an earlier pyramid to compare.",
    "“High” and “rising” are different claims.",
  ),
  question(
    "use-it",
    5,
    "hard",
    "A country has a young population, but one rural district has mostly older people. What most likely explains the difference?",
    [
      [
        "The national data must have been collected incorrectly.",
        "Both can be true at different scales.",
      ],
      [
        "Older people from the cities have a higher birth rate.",
        "This makes no sense for people past the age of having children.",
      ],
      ["Young adults have left the district for work in the cities.", null],
      [
        "The district has a longer summer than the rest of the country.",
        "Climate does not explain the ages.",
      ],
    ],
    "B",
    "When young adults leave, they take their future children with them, and older people constitute more of those who remain.",
    "Local composition is shaped by who moves in and out.",
  ),
]);
