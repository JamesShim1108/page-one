import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "From an airplane window, you can often tell who settled the land, even after 300 years.",
  minutes: 7,
  learningGoals: [
    "PSO-5.B Identify different rural settlement patterns and methods of surveying rural settlements.",
  ],
  bigIdea:
    "Settlement patterns describe where the houses are. Survey methods describe how the land was divided.",
  context: "Two sets of terms, three in each. Most mistakes come from mixing the sets.",
  sections: [
    section(
      "patterns",
      "Where the houses are",
      [
        table(
          "Three patterns",
          ["Pattern", "Looks like", "Why"],
          [
            [
              "Clustered",
              "houses close together, fields around them",
              "for company, safety, or a shared well or church",
            ],
            [
              "Dispersed",
              "each house alone on its own land",
              "each family owns one large block",
            ],
            [
              "Linear",
              "houses in a line",
              "everyone wants to be on the river, road, or dike",
            ],
          ],
        ),
        "The pattern affects daily life. In a clustered village, neighbors are near, and a school is easy to reach, but the walk to the fields may be long. On a dispersed farm in Nebraska, the fields begin at the back door, and the nearest neighbor may be a mile away.",
      ],
      "Together, apart, or in a row.",
    ),
    section(
      "surveys",
      "How the land was divided",
      [
        image(
          "surveys",
          "Three drawings of land seen from above. A, metes and bounds: lots with odd shapes, whose lines run between a tree, a rock, and a stream. B, township and range: a grid of equal squares. C, long lots: narrow strips side by side, each with one end on a river.",
          "Three ways to divide land. Original drawing by Page One.",
          [
            "Which one could be drawn in an office by someone who had never seen the land?",
            "Township and range. The squares do not care about hills or streams. The other two depend on what is on the ground: landmarks in one, and a river in the other.",
          ],
        ),
        "Metes and bounds came from England to the eastern United States. A deed might read, “from the large oak to the bend in the creek.” When the oak died, the arguments began.",
        "Township and range covers much of the land from Ohio to the west. Congress ordered the survey in 1785. Each township is a square, 6 miles on a side, divided into 36 sections of one square mile.",
        "Long lots are French. You can see them along the St. Lawrence River in Quebec and the Mississippi in Louisiana. The river was the road, so everyone got a piece of it.",
        sort(
          "Which set, and which one?",
          "Choose the term that each clue describes.",
          ["Clustered", "Linear", "Metes and bounds", "Township and range", "Long lot"],
          [
            [
              "Roads cross at right angles every mile.",
              3,
              "They follow the edges of the sections.",
            ],
            [
              "Farms 200 yards wide and 2 miles deep line a river.",
              4,
              "Each one has a share of the river.",
            ],
            [
              "A boundary runs from a stone wall to a pine tree.",
              2,
              "It follows landmarks.",
            ],
            [
              "Forty houses stand around a square, with fields outside.",
              0,
              "This is a pattern of houses.",
            ],
            [
              "Houses follow both sides of a road for three miles.",
              1,
              "This is a pattern of houses in a line.",
            ],
          ],
        ),
      ],
      "Landmarks, squares, or strips.",
    ),
  ],
  terms: {
    "Clustered settlement":
      "A pattern in which homes are close together, with fields around them.",
    "Dispersed settlement":
      "A pattern in which homes are far apart, each on its own land.",
    "Linear settlement":
      "A pattern in which homes stand in a line along a road, a river, or a dike.",
    "Metes and bounds":
      "A survey method that describes land by landmarks, directions, and distances.",
    "Township and range": "A survey method that divides land into a grid of squares.",
    "Long lot":
      "A survey method that divides land into narrow strips that reach back from a river or a road.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Read the photograph",
      body: "An exam question shows an aerial photograph with narrow fields on both sides of a river and a line of houses near the water.",
      transferQuestion:
        "Name the survey method and the settlement pattern, and explain how one led to the other.",
      feedback:
        "The land was divided into long lots, and the settlement pattern is linear. Since every lot began at the river, each family built near the water, and the houses formed a line. Use both terms, and say which is which.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
