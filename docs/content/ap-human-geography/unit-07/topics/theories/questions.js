import { bank as build, question, stimulus, table } from "../../../kit.js";

const cocoa = stimulus(
  table(
    "A country that sells mostly cacao (made up for practice)",
    ["Year", "Price of cacao, per ton", "Income from all exports"],
    [
      ["2014", "$3,000", "$5.0 billion"],
      ["2016", "$1,800", "$3.0 billion"],
      ["2018", "$2,400", "$4.1 billion"],
    ],
  ),
);

export const bank = build("7.5", [
  question(
    "rostow",
    1,
    "easy",
    "What does Rostow’s model describe?",
    [
      ["The way in which cities spread outward along roads", "This is an urban model."],
      ["Five stages of economic growth in a country", null],
      ["The three parts of the world economy", "This is Wallerstein’s theory."],
      ["The best place to build a factory", "This is Weber’s theory."],
    ],
    "A",
    "The stages run from a traditional society to an age of high mass consumption.",
    "Consider a staircase.",
  ),
  question(
    "wallerstein",
    1,
    "easy",
    "In Wallerstein’s world system theory, what is the core?",
    [
      ["The center of the earth", "The word is not used in this sense."],
      ["The oldest part of a city", "This concerns cities."],
      [
        "The countries that supply raw materials to factories",
        "This is mostly the periphery.",
      ],
      ["The rich countries that lead the world economy", null],
    ],
    "C",
    "The core has high wages, advanced industry, and strong banks. The United States, Japan, and Germany are examples.",
    "Which countries gain the most from the system?",
  ),
  question(
    "wallerstein",
    2,
    "easy",
    "Which country is usually placed in the semiperiphery?",
    [
      ["Brazil", null],
      ["Canada", "It is in the core as well."],
      ["Chad", "It is in the periphery."],
      ["Switzerland", "It is in the core."],
    ],
    "B",
    "The semiperiphery has features of both. It has growing industry, and it also exports raw materials.",
    "Which one is between rich and poor?",
  ),
  question(
    "dependency",
    1,
    "medium",
    "What do supporters of dependency theory argue?",
    [
      ["Poor countries are poor because of their climate", "This is a different claim."],
      [
        "Every country will become rich if it waits long enough",
        "This is closer to Rostow.",
      ],
      ["Rich countries keep poor ones poor through unequal trade", null],
      [
        "Trade between countries always helps both equally",
        "The theory says the reverse.",
      ],
    ],
    "A",
    "Poor countries sell cheap raw materials and buy costly finished goods, a pattern that often began under colonial rule.",
    "Who depends on whom, and who gains?",
  ),
  question(
    "rostow",
    1,
    "medium",
    "Which is a common criticism of Rostow’s model?",
    [
      ["It says that no country can ever become rich", "It says that every country can."],
      [
        "It has too many stages for most students to remember",
        "This is not a serious criticism.",
      ],
      ["It is based on the history of poor countries", "It is based on rich ones."],
      ["It assumes that all countries can follow the same path", null],
    ],
    "C",
    "Britain and the United States did not have to compete with countries that were already rich, and some had colonies.",
    "Whose history did he use?",
  ),
  question(
    "dependency",
    3,
    "medium",
    "What does the table show about commodity dependence?",
    [
      ["The country’s income rose in every year", "It fell in 2016."],
      ["Its export income follows the price of one product", null],
      [
        "The country sells many different products",
        "One product constitutes most of its exports.",
      ],
      ["The price of cacao had no effect on it", "The two rose and fell together."],
    ],
    "D",
    "When the price fell by 40 percent, so did the income from exports.",
    "Compare the two columns, one year at a time.",
    cocoa,
  ),
  question(
    "wallerstein",
    5,
    "hard",
    "How do Rostow and Wallerstein differ in the way they explain poverty?",
    [
      [
        "Rostow blames the climate, and Wallerstein blames the soil",
        "Neither one does this.",
      ],
      [
        "Rostow studies cities, and Wallerstein studies farms",
        "Both write about whole countries.",
      ],
      ["Rostow looks inside a country, and Wallerstein at the entire system", null],
      [
        "They do not differ, since both of them describe the same five stages",
        "Only Rostow has stages.",
      ],
    ],
    "A",
    "For Rostow, a poor country is at an early stage. For Wallerstein, it is poor because of its place in the world economy.",
    "At what scale does each one look for the cause?",
  ),
  question(
    "rostow",
    2,
    "hard",
    "South Korea was poor in 1960 and is rich today. How do the two theories deal with this case?",
    [
      ["It fits Rostow and moved up in Wallerstein’s system", null],
      [
        "Wallerstein’s theory says that every country will do the same",
        "It says that a core and a periphery will remain.",
      ],
      ["Neither of the theories is about economic growth", "Both are."],
      [
        "Both theories say that it could not happen",
        "Rostow’s model expects such growth.",
      ],
    ],
    "C",
    "Wallerstein’s theory allows single countries to move. It says that the system will still have a core and a periphery.",
    "Can a country change its place in each theory?",
  ),
]);
