import { bank as build, question, stimulus, table } from "../../../kit.js";

const groups = stimulus(
  table(
    "Share of the population in each age group (data made up for practice)",
    ["Country", "0–14", "15–44", "45 and older"],
    [
      ["P", "44%", "43%", "13%"],
      ["Q", "20%", "39%", "41%"],
      ["R", "12%", "33%", "55%"],
    ],
  ),
);

export const bank = build("3.6", [
  question(
    "read-the-shape",
    2,
    "easy",
    "An age structure diagram has a very wide base and narrows quickly toward the top. What does this suggest?",
    [
      ["The population will grow rapidly.", null],
      ["The population will shrink.", "This is suggested by a narrow base."],
      [
        "The population will remain the same.",
        "This is suggested by nearly straight sides.",
      ],
      [
        "Most people live to a very old age.",
        "The narrow top shows that few people are old.",
      ],
    ],
    "D",
    "Many children today means many parents in the next generation.",
    "Read the base first. It shows the future parents.",
  ),
  question(
    "read-the-shape",
    2,
    "easy",
    "What do the bars on the two sides of an age structure diagram show?",
    [
      ["Births and deaths", "The diagram shows who is alive now."],
      ["Two different years", "One diagram shows one year."],
      ["Cities and rural areas", "The two sides stand for males and females."],
      ["Males and females", null],
    ],
    "A",
    "Each age group is divided into males on one side and females on the other.",
    "The bars are stacked by age, and the sides are divided by sex.",
  ),
  question(
    "read-the-shape",
    5,
    "easy",
    "Based on the table, which country is likely to grow the fastest?",
    [
      ["Q", "Only 20% of its people are under 15."],
      ["R", "It has the smallest share of children."],
      ["P", null],
      ["All three at the same rate", "Their shares of children are very different."],
    ],
    "A",
    "In country P, 44% of the people are under 15 and will soon reach the reproductive years.",
    "Compare the first column, which shows the share of children.",
    groups,
  ),
  question(
    "read-the-shape",
    5,
    "medium",
    "Based on the table, which description fits the diagram for country R?",
    [
      ["A triangle with a wide base", "Only 12% of its people are children."],
      ["A base that is narrower than the middle and top", null],
      [
        "Sides that are nearly straight",
        "The youngest group is far smaller than the others.",
      ],
      [
        "A shape with no post-reproductive group",
        "More than half of its people are 45 or older.",
      ],
    ],
    "C",
    "Few children and many older people make the base narrow and the upper part wide.",
    "Picture the bars. A small share at the bottom is a short bar.",
    groups,
  ),
  question(
    "momentum",
    1,
    "medium",
    "In a country with a wide-based diagram, couples suddenly begin to have only two children each. What will happen to the population over the next 20 years?",
    [
      [
        "It will shrink at once.",
        "Many young people have not yet had their own children.",
      ],
      ["It will stay exactly the same.", "The number of parents is still growing."],
      ["It will grow faster than before.", "Smaller families slow the growth."],
      ["It will go on growing, because many people are young.", null],
    ],
    "B",
    "This is population momentum. A large group of children will grow up and have children of their own.",
    "Think about who is about to become a parent.",
  ),
  question(
    "momentum",
    7,
    "medium",
    "Based on the table, which service will country R most likely need more of in the next 20 years?",
    [
      ["Primary schools", "Its share of children is small."],
      ["Maternity hospitals", "Few of its people are entering the reproductive years."],
      ["Health care for older people", null],
      [
        "Job training for a growing number of teenagers",
        "Its number of teenagers will shrink.",
      ],
    ],
    "D",
    "More than half of its people are 45 or older, and they will need more care as they age.",
    "Find the largest group and move it 20 years ahead.",
    groups,
  ),
  question(
    "read-the-shape",
    2,
    "hard",
    "The diagrams of two countries have the same shape, but the scale of one extends to 1 million and the scale of the other extends to 20 million. What do the countries have in common?",
    [
      ["The same population", "The scales show that the sizes are very different."],
      ["A similar expected rate of growth", null],
      ["The same number of births each year", "The larger country has many more births."],
      ["The same land area", "The diagrams give no information about area."],
    ],
    "A",
    "The shape shows the share of people in each group, which predicts the rate of growth.",
    "Shape gives the rate. Scale gives the size.",
  ),
  question(
    "momentum",
    5,
    "hard",
    "A diagram bulges at ages 55 to 74 and is narrower above and below. Which event best explains the bulge?",
    [
      ["A period of very high birth rates 55 to 74 years ago", null],
      [
        "A period of very high birth rates in the last 10 years",
        "This would make the bottom of the diagram wide.",
      ],
      [
        "A disease that mainly affected people aged 55 to 74",
        "This would make that part narrower.",
      ],
      [
        "A fall in the birth rate 55 to 74 years ago",
        "This would make that part narrower.",
      ],
    ],
    "D",
    "People who are 55 to 74 now were born 55 to 74 years ago, when more babies than usual were born.",
    "Subtract the age from the present to find when the group was born.",
  ),
]);
