// Eighth Reading and Writing set: command of evidence with tables and graphs. The studies
// and their data are invented for practice, and each one says so.
import { writingItems } from "../rw-kit.js";

const { build } = writingItems("tp-rw-s8");

const COE = "rw-command-of-evidence";
const uses = (kind, goal) =>
  `Which choice most effectively uses data from the ${kind} to ${goal}?`;
const COMPLETE = "complete the statement";
const ILLUSTRATE = "illustrate the claim";

const table = (title, columns, rows) => ({
  variant: "quantitative",
  table: { title, columns, rows, data: "illustrative" },
});
const bars = (title, alt, y, categories, series) => ({
  variant: "quantitative",
  figure: {
    type: "bars",
    title,
    alt,
    y,
    categories,
    series: series.map(([name, values]) => ({ name, values })),
    note: "Illustrative data written for practice.",
  },
});

export const items = [
  build(
    "001",
    COE,
    "easy",
    uses("table", COMPLETE),
    "Gardeners often cover the soil around their plants with straw or bark, which slows the loss of water. A student measured how much water was left in pots of soil three days after watering. The pots covered with straw held more water than the uncovered pots did: [_]",
    "A",
    [
      [
        "41% of the water was left under bark, compared with 22% in uncovered pots.",
        "These figures are correct, but the statement is about straw.",
      ],
      [
        "48% of the water was left under straw, compared with 41% under bark.",
        "This compares two covers and does not mention uncovered pots.",
      ],
      [
        "48% of the water was left under straw, compared with 22% in uncovered pots.",
        null,
      ],
      [
        "22% of the water was left under straw, compared with 48% in uncovered pots.",
        "This exchanges the two values in the table.",
      ],
    ],
    "The statement compares straw with no cover. The table gives 48% for straw and 22% for uncovered soil.",
    {
      completes: true,
      ...table(
        "Water left in soil after three days",
        ["Cover", "Water left"],
        [
          ["None", "22%"],
          ["Bark", "41%"],
          ["Straw", "48%"],
        ],
      ),
    },
  ),
  build(
    "002",
    COE,
    "medium",
    uses("graph", COMPLETE),
    "Ecologists counted the bees that visited two kinds of flowers in a meadow at three times of day. They had expected both kinds to receive the most visits at noon, when the air is warmest. The clover fit this pattern, but the primrose did not: [_]",
    "D",
    [
      ["it received 34 visits in the evening and only 9 at noon.", null],
      [
        "it received fewer visits in the morning than the clover did.",
        "This compares the two flowers in the morning, but the pattern is about noon.",
      ],
      [
        "its visits rose from 9 at noon to 52 in the evening.",
        "The value 52 belongs to the clover at noon.",
      ],
      [
        "it received 12 visits in the morning and 9 at noon.",
        "This is true and shows more visits in the morning than at noon, but it leaves out the time with by far the most visits.",
      ],
    ],
    "The expected pattern is the most visits at noon. The primrose had its fewest visits at noon, 9, and its most in the evening, 34.",
    {
      completes: true,
      ...bars(
        "Bee visits per hour",
        "Bar graph of bee visits per hour. Clover: morning 30, noon 52, evening 18. Primrose: morning 12, noon 9, evening 34.",
        { min: 0, max: 60, step: 10, label: "Visits" },
        ["Morning", "Noon", "Evening"],
        [
          ["Clover", [30, 52, 18]],
          ["Primrose", [12, 9, 34]],
        ],
      ),
    },
  ),
  build(
    "003",
    COE,
    "medium",
    uses("table", "support the engineer’s conclusion"),
    "An engineer tested three kinds of paint for bridges by hanging painted steel plates over salt water. She measured the rust on each plate after one year and again after five years. She concluded that a test lasting only one year could lead a city to choose the wrong paint.",
    "C",
    [
      [
        "Paint X had the least rust after one year and also had less rust than Paint Z after five years.",
        "The table shows more rust for Paint X than for Paint Z after five years.",
      ],
      [
        "All three paints had more rust after five years than after one year.",
        "This does not show that the choice of paint would change.",
      ],
      [
        "Paint Y had more rust than Paint X both after one year and after five years.",
        "After five years, Paint Y had less rust than Paint X, so this is false.",
      ],
      ["Paint X had the least rust after one year but the most after five years.", null],
    ],
    "A one-year test would favor Paint X, with 2% rust. After five years, Paint X had 31%, more than either of the others, so the early result was misleading.",
    table(
      "Area covered by rust",
      ["Paint", "After one year", "After five years"],
      [
        ["X", "2%", "31%"],
        ["Y", "4%", "12%"],
        ["Z", "5%", "19%"],
      ],
    ),
  ),
  build(
    "004",
    COE,
    "hard",
    uses("table", "support the researchers’ hypothesis"),
    "Researchers studying reading aloud gave the same story to families with four-year-old children. Some parents only read the text, and others stopped to ask questions about it. The researchers hypothesized that questions help children learn new words mainly because the children say the words themselves, and not because the story takes longer to finish.",
    "A",
    [
      [
        "Children in the “questions” group learned more words than children in the “text only” group.",
        "This shows that questions help, but it does not separate saying the words from spending more time.",
      ],
      [
        "Children learned 5.8 words when they said the words and 3.1 when the parent paused for the same amount of time.",
        null,
      ],
      [
        "Children in the “long pauses” group learned about as many words as children in the “text only” group.",
        "This suggests that time alone does little, but it leaves out the children who said the words.",
      ],
      [
        "Children learned the most words when the story took the longest to finish.",
        "The two longest readings took equal time, so length does not explain the difference.",
      ],
    ],
    "The hypothesis sets two explanations against each other. The groups with questions and with long pauses both took 14 minutes, so only saying the words can explain 5.8 words compared with 3.1.",
    table(
      "New words learned from one story",
      ["How the parent read", "Length of reading", "Mean words learned"],
      [
        ["Text only", "8 minutes", "2.9"],
        ["Long pauses", "14 minutes", "3.1"],
        ["Questions that the child answered with the words", "14 minutes", "5.8"],
      ],
    ),
  ),
  build(
    "005",
    COE,
    "medium",
    uses("graph", ILLUSTRATE),
    "City planners compared four neighborhoods before and after new bus lanes opened. The bus lanes shortened bus trips in every neighborhood, but the neighborhoods did not all benefit equally. Those farthest from the center gained the most time.",
    "A",
    [
      [
        "In Harbor, the neighborhood nearest the center, trips became 2 minutes shorter.",
        "This gives one neighborhood and compares it with nothing.",
      ],
      [
        "In Easton, trips took 32 minutes after the lanes opened, longer than in any other neighborhood.",
        "This compares the length of trips and not the time gained.",
      ],
      [
        "Trips became 16 minutes shorter in Easton, the farthest, but only 2 minutes shorter in Harbor, the nearest.",
        null,
      ],
      [
        "Trips in Midvale and Ridge became shorter by almost the same number of minutes after the lanes opened.",
        "This suggests that two neighborhoods benefited about equally, which does not illustrate the claim.",
      ],
    ],
    "The claim links distance with time gained. Comparing the farthest neighborhood (48 to 32 minutes) with the nearest (14 to 12 minutes) shows both parts.",
    bars(
      "Mean bus trip to the center (neighborhoods in order of distance)",
      "Bar graph of trip times in minutes before and after. Harbor 14 and 12, Midvale 25 and 18, Ridge 34 and 26, Easton 48 and 32.",
      { min: 0, max: 50, step: 10, label: "Minutes" },
      ["Harbor", "Midvale", "Ridge", "Easton"],
      [
        ["Before", [14, 25, 34, 48]],
        ["After", [12, 18, 26, 32]],
      ],
    ),
  ),
  build(
    "006",
    COE,
    "hard",
    uses("table", COMPLETE),
    "A museum tried two ways of labeling its paintings. Short labels gave only a title and a date, and long labels told a story about the painting. The director worried that long labels would lead visitors to read more and look less. The results did not support this worry. Although visitors spent more time reading the long labels, [_]",
    "C",
    [
      [
        "they spent only 6 seconds reading the short labels.",
        "This is about reading and does not address looking.",
      ],
      [
        "they spent less time looking at paintings with short labels than reading the long labels.",
        "This compares looking in one group with reading in the other, which does not answer the worry.",
      ],
      [
        "they remembered 61% of the paintings with long labels.",
        "Memory was measured, but the worry is about how long visitors look.",
      ],
      [
        "they also spent more time looking at the paintings, 27 seconds compared with 15.",
        null,
      ],
    ],
    "The worry is that long labels reduce looking. The table shows the opposite: visitors looked for 27 seconds with long labels and for 15 seconds with short ones.",
    {
      completes: true,
      ...table(
        "Visitors’ behavior at each painting",
        ["Measure", "Short labels", "Long labels"],
        [
          ["Mean time reading", "6 seconds", "22 seconds"],
          ["Mean time looking", "15 seconds", "27 seconds"],
          ["Paintings remembered later", "38%", "61%"],
        ],
      ),
    },
  ),
  build(
    "007",
    COE,
    "medium",
    uses("graph", "support the student’s claim"),
    "A student compared how well three materials keep a drink cold. She put the same amount of ice water in identical cups wrapped in wool, foil, or cork and recorded the temperature every hour. She claims that the best material depends on how long the drink must stay cold.",
    "C",
    [
      [
        "After one hour the foil cup was the coldest, but after four hours the wool cup was.",
        null,
      ],
      [
        "After four hours the cup wrapped in cork was warmer than it had been after one hour.",
        "All of the cups warmed up, so this does not show that the best material changes.",
      ],
      [
        "The wool cup was colder than the cork cup after one hour and after four hours.",
        "This is true, but the order of wool and cork stays the same, so it does not support the claim.",
      ],
      [
        "The foil cup was colder than the cork cup and the wool cup after four hours.",
        "After four hours, the foil cup was the warmest.",
      ],
    ],
    "To support the claim, the best material must change with time. Foil was best after one hour (3°C), and wool was best after four hours (9°C).",
    bars(
      "Temperature of the water",
      "Bar graph of temperature in degrees Celsius. After one hour: wool 4, foil 3, cork 5. After four hours: wool 9, foil 14, cork 11.",
      { min: 0, max: 16, step: 2, label: "Temperature (°C)" },
      ["After one hour", "After four hours"],
      [
        ["Wool", [4, 9]],
        ["Foil", [3, 14]],
        ["Cork", [5, 11]],
      ],
    ),
  ),
  build(
    "008",
    COE,
    "hard",
    uses("table", "support the historian’s argument"),
    "A historian studied the letters of a trading family over thirty years. She argues that the family wrote less about business over time, not because business mattered less to them, but because they came to use another kind of record for it.",
    "A",
    [
      [
        "The number of letters about business fell from 140 in the first decade to 35 in the third.",
        "This shows that the letters became fewer, but it gives no sign of another kind of record.",
      ],
      [
        "Letters about business fell from 140 to 35, while pages in the account books rose from 60 to 410.",
        null,
      ],
      [
        "Letters about family matters rose from 90 to 105, while letters about business fell from 140 to 35.",
        "This might suggest that the family lost interest in business, which the historian denies.",
      ],
      [
        "The account books had 230 pages in the second decade and 410 pages in the third decade.",
        "This shows growth in the account books but does not mention the letters.",
      ],
    ],
    "The argument has two parts, fewer business letters and a move to another record. Only the pair of numbers for letters and account books shows both.",
    table(
      "Records of the family",
      [
        "Decade",
        "Letters about business",
        "Letters about family",
        "Pages of account books",
      ],
      [
        ["First", "140", "90", "60"],
        ["Second", "85", "98", "230"],
        ["Third", "35", "105", "410"],
      ],
    ),
  ),
];
