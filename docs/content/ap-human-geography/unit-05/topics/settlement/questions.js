import { bank as build, question, stimulus, image } from "../../../kit.js";

const plans = stimulus(
  image(
    "surveys-plain",
    "Three drawings of land seen from above. A: lots with odd shapes, whose lines run between a tree, a rock, and a stream. B: a grid of equal squares, with one house in most of them. C: long, narrow strips side by side, each with one end on a river, and a row of houses along the river.",
    "Three ways to divide land. Original drawing by Page One.",
  ),
);

export const bank = build("5.2", [
  question(
    "patterns",
    4,
    "easy",
    "In a village, the houses stand close together around a church, and the fields lie outside. Which pattern is this?",
    [
      ["Dispersed", "Here, houses would be far apart."],
      ["Clustered", null],
      ["Linear", "Here, houses would be in a line."],
      ["Township", "This is a way to divide land rather than a pattern of houses."],
    ],
    "A",
    "People live near one another and walk out to their fields. This is common in Europe and much of Asia.",
    "Are the houses together, apart, or in a row?",
  ),
  question(
    "patterns",
    1,
    "easy",
    "Where is a linear settlement most likely to be found?",
    [
      ["On a wide plain with one farm per square mile", "This would be dispersed."],
      ["Around the walls of an old castle", "This would be clustered."],
      ["In the middle of a large desert", "Few people would settle there at all."],
      ["Along a river, a road, or a dike", null],
    ],
    "C",
    "People line up to share something long and narrow.",
    "What could people line up beside?",
  ),
  question(
    "surveys",
    1,
    "easy",
    "Which survey system divides land into squares?",
    [
      ["Township and range", null],
      ["Long lot", "This uses narrow strips that start at a river."],
      ["Clustered village", "This is a settlement pattern."],
      ["Metes and bounds", "This uses trees, streams, and other landmarks."],
    ],
    "B",
    "It covers much of the United States west of the original colonies. Each township is 6 miles on a side.",
    "Consider the view from an airplane over Iowa.",
  ),
  question(
    "surveys",
    4,
    "medium",
    "Which survey system produced drawing A?",
    [
      ["Township and range", "This would produce squares of equal size."],
      ["Long lot", "This would produce narrow strips from a river."],
      ["Metes and bounds", null],
      [
        "Dispersed settlement",
        "This describes where houses are rather than how land is divided.",
      ],
    ],
    "A",
    "The lots have odd shapes, since the lines run from a tree to a rock to a bend in a stream.",
    "Are the lots regular or irregular? What might the lines be following?",
    plans,
  ),
  question(
    "surveys",
    4,
    "medium",
    "Why did French settlers divide the land as in drawing C?",
    [
      ["To make every farm a perfect square", "The farms are long and thin."],
      [
        "To keep neighbors as far apart as possible",
        "The houses are close, in a line along the river.",
      ],
      ["To leave the river open for everyone to use", "Each lot ends at the river."],
      ["To give each farm a share of the river", null],
    ],
    "C",
    "The river was the road. Each family had water, a landing for boats, good soil, and woods at the back.",
    "What does every one of the lots touch?",
    plans,
  ),
  question(
    "surveys",
    4,
    "medium",
    "A traveler flies over an area where roads meet at right angles and fields are squares of the same size. What is the most likely history?",
    [
      ["Farmers settled it slowly without a plan", "This would leave irregular lots."],
      ["A government surveyed it before it was sold", null],
      ["It has been farmed for thousands of years", "Older land is seldom so regular."],
      [
        "French colonists settled it along a major river",
        "This would leave long, narrow lots.",
      ],
    ],
    "D",
    "The United States marked out the grid first and sold the squares to settlers.",
    "Could such a regular pattern have happened by chance?",
  ),
  question(
    "patterns",
    1,
    "hard",
    "What is one disadvantage of a dispersed settlement compared with a clustered one?",
    [
      [
        "Farmers must walk far to reach their fields",
        "They live on their land, so this is not a problem.",
      ],
      ["Farms must be much smaller than in a village", "They are usually larger."],
      ["Schools and other services are harder to reach", null],
      [
        "Fields must be shared by the entire village",
        "This is more common with a clustered settlement.",
      ],
    ],
    "A",
    "When people live far apart, it costs more to bring roads, buses, and power to each of them.",
    "What is easier when everyone lives close together?",
  ),
  question(
    "patterns",
    2,
    "hard",
    "A student writes, “Long lots are a linear settlement pattern.” What is the best correction?",
    [
      ["Long lots divide land, and the houses form a line", null],
      [
        "Linear settlements are found only in France",
        "They are found in many countries.",
      ],
      [
        "Long lots were never used in North America",
        "They can still be seen in Quebec and Louisiana.",
      ],
      [
        "Long lots are a clustered settlement pattern",
        "They are not a settlement pattern at all.",
      ],
    ],
    "C",
    "A survey system is about property. A settlement pattern is about houses. The first often leads to the second.",
    "Which of the two terms is about land, and which is about homes?",
  ),
]);
