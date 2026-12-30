import { bank as build, question, stimulus, table } from "../../../kit.js";

const groups = stimulus(
  table(
    "Population by age, in millions (made up for practice)",
    ["Country", "0–14", "15–64", "65 and over"],
    [
      ["Jova", "24", "40", "4"],
      ["Kell", "8", "40", "20"],
      ["Lund", "10", "50", "10"],
    ],
  ),
);

export const bank = build("2.9", [
  question(
    "why",
    1,
    "easy",
    "Which two changes cause a population to age?",
    [
      ["Rising birth rates and shorter lives", "Both of these would make it younger."],
      ["Falling birth rates and longer lives", null],
      ["Rising birth rates and more immigration", "Both usually make it younger."],
      ["Falling birth rates and shorter lives", "Only the first would make it older."],
    ],
    "D",
    "There are fewer young people and more old ones.",
    "Consider both ends of the pyramid.",
  ),
  question(
    "dependency",
    1,
    "easy",
    "Whom does the dependency ratio count as dependents?",
    [
      ["Everyone who does not have a job", "It is based on age rather than on jobs."],
      ["Only people who are 65 and over", "It also counts children."],
      ["Only children under 15", "It also counts older people."],
      ["People under 15 and over 64", null],
    ],
    "B",
    "These are the ages at which most people do not work for pay.",
    "Two groups depend on the one in the middle.",
  ),
  question(
    "effects",
    1,
    "easy",
    "Which problem is most common in countries with aging populations?",
    [
      ["Too few workers", null],
      ["Too few hospitals for newborn babies", "They have few births."],
      ["Too many students in each school", "They have few children."],
      ["Too many young people without jobs", "They have few young people."],
    ],
    "D",
    "More people retire each year than begin to work.",
    "Compare the size of the groups that are entering and leaving work.",
  ),
  question(
    "dependency",
    3,
    "medium",
    "What is Lund’s dependency ratio, for every 100 people of working age?",
    [
      ["20", "This counts only one of the two dependent groups."],
      ["250", "This divides the workers by the dependents."],
      ["40", null],
      ["29", "This divides the dependents by the entire population."],
    ],
    "A",
    "(10 + 10) ÷ 50 = 0.40, which is 40 for every 100.",
    "Add both groups, and divide by those aged 15 to 64.",
    groups,
  ),
  question(
    "dependency",
    3,
    "medium",
    "Jova and Kell have the same dependency ratio. Which of the following statements about them is best?",
    [
      [
        "They face the same needs, because the ratio is the same.",
        "Their dependents are of very different ages.",
      ],
      [
        "Jova needs schools, and Kell needs hospitals and care for its many older people.",
        null,
      ],
      [
        "Jova needs care for older people, and Kell needs schools.",
        "This has the two countries the wrong way around.",
      ],
      [
        "Neither has any needs, because each has 40 million workers.",
        "Each worker supports 0.7 other people.",
      ],
    ],
    "A",
    "Both ratios are 28 ÷ 40 = 70 for every 100. But Jova’s dependents are mostly children, and Kell’s are mostly old.",
    "Consider which column constitutes most of the dependents.",
    groups,
  ),
  question(
    "effects",
    1,
    "medium",
    "Which policy would add to the number of workers in an aging country the fastest?",
    [
      [
        "Paying couples to have a second child",
        "Those children will not work for about 20 years.",
      ],
      ["Building more elementary schools", "This does not add workers."],
      ["Lowering the age of retirement", "This would reduce the number of workers."],
      ["Admitting young adults from abroad", null],
    ],
    "A",
    "They can begin work as soon as they arrive.",
    "Determine how many years pass before each choice adds a worker.",
  ),
  question(
    "effects",
    1,
    "hard",
    "Why might a government in an aging country find it difficult to raise the retirement age?",
    [
      ["Older people are a large share of the voters.", null],
      [
        "Most countries have no retirement age.",
        "Many set an age at which pensions begin.",
      ],
      [
        "Raising it would add to the cost of pensions.",
        "It would reduce the cost, because people would collect for fewer years.",
      ],
      [
        "Raising it would lower the number of workers.",
        "It would keep people at work longer.",
      ],
    ],
    "C",
    "The change would save money, but the people whom it affects most are the ones who vote in large numbers.",
    "This is a political effect. Determine who would object, and how much power they have.",
  ),
  question(
    "why",
    5,
    "hard",
    "A country as a whole is growing old, but its largest city is young. What best explains this?",
    [
      [
        "Life expectancy is much shorter in the city than in the country.",
        "Cities usually have better health care.",
      ],
      [
        "The city does not count its older residents in the census.",
        "A census tries to count every age group.",
      ],
      ["Young adults move to the city for school and work.", null],
      [
        "People in the city have the highest birth rate in the country.",
        "Birth rates are usually lower in cities.",
      ],
    ],
    "D",
    "Migration inside a country can make one place younger and another older.",
    "At the local scale, ask who moves in and who moves out.",
  ),
]);
