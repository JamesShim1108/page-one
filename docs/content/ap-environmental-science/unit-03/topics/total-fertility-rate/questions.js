import { bank as build, question, stimulus, table } from "../../../kit.js";

const countries = stimulus(
  table(
    "Four countries (data made up for practice)",
    [
      "Country",
      "TFR",
      "Girls who finish secondary school",
      "Infant deaths per 1,000 births",
    ],
    [
      ["J", "1.4", "97%", "2"],
      ["K", "2.1", "88%", "8"],
      ["L", "3.6", "46%", "34"],
      ["M", "5.2", "19%", "67"],
    ],
  ),
);

export const bank = build("3.7", [
  question(
    "tfr",
    1,
    "easy",
    "What does total fertility rate measure?",
    [
      ["Births per 1,000 people in one year", "This is the crude birth rate."],
      ["The average number of children per woman", null],
      [
        "The percent of women who have children",
        "TFR is an average number rather than a percent.",
      ],
      [
        "Babies who die in their first year",
        "This is measured by the infant mortality rate.",
      ],
    ],
    "A",
    "TFR is the average number of children that a woman has during her reproductive years.",
    "TFR is about one woman over many years. Birth rate is about 1,000 people in one year.",
  ),
  question(
    "tfr",
    5,
    "easy",
    "Based on the table, which country is most likely to have a shrinking population in the future, if no one moves in or out?",
    [
      ["K", "It is at replacement level."],
      ["L", "Its TFR is above replacement level."],
      ["M", "It has the highest TFR."],
      ["J", null],
    ],
    "A",
    "Its TFR of 1.4 is well below the replacement level of about 2.1.",
    "Compare each TFR with 2.1.",
    countries,
  ),
  question(
    "tfr",
    1,
    "easy",
    "Why is replacement level about 2.1 and not exactly 2.0?",
    [
      ["Some children do not grow up.", null],
      ["Some families have twins.", "Twins are already included in the average."],
      [
        "Some people move to other countries.",
        "Replacement level does not include migration.",
      ],
      [
        "Some parents have more than two children.",
        "TFR is an average, so this is already included.",
      ],
    ],
    "D",
    "The extra 0.1 compensates for children who do not live to have children of their own.",
    "Two children replace two parents only if both of the children grow up.",
  ),
  question(
    "what-changes-it",
    5,
    "medium",
    "Based on the table, what is the relationship between education for girls and TFR?",
    [
      [
        "As more girls finish school, TFR rises.",
        "The country with the most education has the lowest TFR.",
      ],
      ["There is no relationship.", "The values change together in all four countries."],
      ["As more girls finish school, TFR falls.", null],
      [
        "TFR falls only when all girls finish school.",
        "TFR is lower at each step from 19% to 97%.",
      ],
    ],
    "A",
    "From country M to country J, the percent who finish school rises, and TFR falls from 5.2 to 1.4.",
    "Read down both columns and note which way each one goes.",
    countries,
  ),
  question(
    "what-changes-it",
    1,
    "medium",
    "How does a higher average age at which women have their first child affect TFR?",
    [
      [
        "It raises TFR, because older mothers have more children.",
        "Starting later leaves fewer years in which to have children.",
      ],
      ["It lowers TFR, because fewer reproductive years are left.", null],
      [
        "It has no effect, because the number of women is the same.",
        "TFR counts children per woman, and this number changes.",
      ],
      [
        "It raises TFR, because fewer babies die.",
        "This describes infant mortality rather than the age of the mother.",
      ],
    ],
    "C",
    "A woman who has her first child at 30 has less time for more children than one who starts at 18.",
    "TFR depends on the number of years in which a woman could have children.",
  ),
  question(
    "what-changes-it",
    1,
    "medium",
    "In many countries, TFR falls some years after infant mortality falls. Which explanation is most accurate?",
    [
      [
        "Fewer babies are born because fewer women survive.",
        "Lower infant mortality does not mean that fewer women survive.",
      ],
      [
        "Parents no longer want any children.",
        "Families become smaller, but they do not disappear.",
      ],
      [
        "Governments punish families for having children.",
        "This is not the usual reason for the change.",
      ],
      ["Parents expect all of their children to live.", null],
    ],
    "A",
    "Where many babies die, families may have more children so that some will grow up.",
    "The delay is a clue. Parents need time to see that children are surviving.",
  ),
  question(
    "what-changes-it",
    7,
    "hard",
    "A country with a TFR of 4.8 wants to lower it. Which program is most likely to work, based on the factors in this topic?",
    [
      ["Free secondary school for girls, and health clinics in villages", null],
      [
        "Payments to families for each child after the second",
        "This encourages larger families.",
      ],
      ["A law that lowers the age of marriage", "Earlier marriage usually raises TFR."],
      [
        "New machines for large farms owned by companies",
        "This does not directly affect education or health care.",
      ],
    ],
    "B",
    "Education delays the first birth, and clinics offer family planning and help babies survive.",
    "Identify education, health care, and family planning together.",
  ),
  question(
    "tfr",
    5,
    "hard",
    "Country T has a TFR of 1.7, but its population is still growing. Which pair of explanations is possible?",
    [
      ["High infant mortality and little immigration", "Both would make growth slower."],
      [
        "Few young adults and a high death rate",
        "Both would make the population shrink.",
      ],
      ["Immigration, and a large group of young adults", null],
      [
        "Late marriage and widespread family planning",
        "These help to explain a low TFR rather than growth.",
      ],
    ],
    "B",
    "People who move in add to the population. A large group of young adults has many births even when families are small.",
    "TFR is not the only cause of growth. Think of migration and of momentum.",
  ),
]);
