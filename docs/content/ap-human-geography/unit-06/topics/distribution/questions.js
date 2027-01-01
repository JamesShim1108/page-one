import { bank as build, question, stimulus, table } from "../../../kit.js";

const ranks = stimulus(
  table(
    "The four largest cities of three countries, in millions (made up for practice)",
    ["Country", "1st", "2nd", "3rd", "4th"],
    [
      ["S", "9.0", "1.5", "1.2", "0.9"],
      ["T", "6.0", "3.1", "1.9", "1.5"],
      ["U", "2.2", "2.1", "2.0", "1.9"],
    ],
  ),
);

export const bank = build("6.4", [
  question(
    "sizes",
    1,
    "easy",
    "What is a primate city?",
    [
      ["The oldest city in a country", "The term concerns size and influence."],
      ["A city over twice as large as any other in its country", null],
      [
        "Any city that has a zoo, a university, and a stadium",
        "The word is unrelated to animals.",
      ],
      ["A city that has no suburbs", "Most primate cities have many."],
    ],
    "A",
    "Mexico City, Paris, and Bangkok are examples. They also lead in politics and culture.",
    "“Prime” means first. How far ahead of the second is it?",
  ),
  question(
    "sizes",
    2,
    "easy",
    "According to the rank-size rule, if the largest city has 8 million people, how many should the fourth-largest have?",
    [
      ["8 million", "This is the first city."],
      ["4 million", "This is the second city."],
      ["1 million", "This is the eighth city."],
      ["2 million", null],
    ],
    "C",
    "Divide the largest by the rank: 8 million ÷ 4 = 2 million.",
    "The nth city has 1/n of the people of the largest.",
  ),
  question(
    "places",
    1,
    "easy",
    "In central place theory, what is the range of a good?",
    [
      ["The farthest that people will travel to buy it", null],
      ["The highest price that people will pay for it", "The term concerns distance."],
      [
        "The variety of colors and sizes in the shop",
        "This is an everyday sense of the word.",
      ],
      ["The number of people needed to keep a shop open", "This is the threshold."],
    ],
    "B",
    "People drive an hour to buy a car but not to buy bread.",
    "Is it measured in people or in miles?",
  ),
  question(
    "sizes",
    3,
    "medium",
    "Which country in the table comes closest to the rank-size rule?",
    [
      ["Country S", "Its largest city is 6 times as large as the second."],
      ["Country U", "Its four cities are almost the same size."],
      ["Country T", null],
      ["None of the three", "One of them fits almost exactly."],
    ],
    "A",
    "The rule predicts 6.0, 3.0, 2.0, and 1.5 million for a largest city of 6 million.",
    "Divide each country’s largest city by 2, 3, and 4.",
    ranks,
  ),
  question(
    "places",
    2,
    "medium",
    "Why are there many small towns with a gas station but few cities with a heart surgery center?",
    [
      ["Doctors do not like to live in small towns", "The theory concerns customers."],
      ["Gasoline has a longer range than surgery does", "It has a shorter one."],
      ["Small towns do not allow hospitals", "Many have one."],
      ["Surgery needs a much larger threshold of people", null],
    ],
    "C",
    "A few hundred drivers can support a gas station. A surgery center needs hundreds of thousands of people around it.",
    "How many customers does each one need?",
  ),
  question(
    "gravity",
    2,
    "medium",
    "What does the gravity model predict?",
    [
      [
        "Heavy goods are always shipped to the largest city",
        "The model is not about weight.",
      ],
      ["Large cities that are close together interact the most", null],
      ["Small cities have the strongest links to one another", "Large ones do."],
      ["All cities attract one another equally", "Size and distance make a difference."],
    ],
    "D",
    "New York and Philadelphia exchange more people and goods than New York and Boise do.",
    "Two things matter: how large, and how far.",
  ),
  question(
    "places",
    1,
    "hard",
    "Why did Christaller use hexagons in central place theory?",
    [
      ["Towns in Germany have six sides", "They do not."],
      [
        "Six is the number of goods that each town sells",
        "The number of goods is not fixed.",
      ],
      ["They cover the land with no gaps and no overlap", null],
      ["A circle is too difficult to draw on a map", "Circles are easy to draw."],
    ],
    "A",
    "Circles would leave gaps or overlap. Hexagons are close to circles in shape and fit together.",
    "Try to cover a table with round plates.",
  ),
  question(
    "sizes",
    5,
    "hard",
    "Which is a likely disadvantage for a country with a primate city?",
    [
      ["Other regions fall behind the largest city", null],
      [
        "Every region receives the same amount of investment",
        "The reverse is usually true.",
      ],
      ["The largest city has no jobs to offer", "It usually has the most."],
      [
        "Its people speak too many languages",
        "This is not linked to the size of its cities.",
      ],
    ],
    "C",
    "People who want a career move to the primate city, and this widens the gap.",
    "Where would you build your office in such a country?",
  ),
  // Asked only by the shrinking book, and not by any quiz.
  question(
    "gravity",
    2,
    "medium",
    "Which pattern is hardest to explain with the gravity model?",
    [
      [
        "Two small towns that are far apart have little contact.",
        "The model predicts this, because both are small and far apart.",
      ],
      [
        "A large city draws more visitors than a small town at the same distance.",
        "The model predicts this, because size increases contact.",
      ],
      ["Migrants choose a distant city because their relatives live there.", null],
      [
        "Two large cities near each other exchange many trucks.",
        "The model predicts this, because both are large and near.",
      ],
    ],
    "D",
    "The model uses only size and distance. It does not include family ties, borders, or languages.",
    "Ask which pattern depends on something other than size and distance.",
    { bookOnly: true },
  ),
]);
