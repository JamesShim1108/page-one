import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.6", {
  summary:
    "How a watershed directs runoff, and which characteristics affect the movement of water within it.",
  minutes: 7,
  learningGoals: ["ERT-4.F Describe the characteristics of a watershed."],
  bigIdea:
    "Everyone lives in a watershed. What happens on the hills ends up in the river.",
  context:
    "Rain that rises at the equator or over an ocean has to land somewhere. The shape of the land decides where it goes next.",
  sections: [
    section(
      "what-it-is",
      "One area, one outlet.",
      [
        "A watershed is all the land that drains into the same body of water, such as a river, a lake, or a bay. Its edge is a divide, a line of high ground. A raindrop on one side of the divide goes to one river, and a raindrop a step away goes to another.",
        "Small watersheds are parts of larger ones. The land around a creek belongs to the watershed of the creek, of the river that it joins, and of the sea that the river reaches.",
        table(
          "What makes one watershed different from another",
          ["Characteristic", "Why it matters"],
          [
            ["Area", "A larger area collects more water"],
            ["Length", "In a long watershed, water takes more time to reach the outlet"],
            [
              "Slope",
              "Steep land has faster runoff, more erosion, and less infiltration",
            ],
            ["Soil", "Sandy soil lets water in, and clay or pavement sends it away"],
            ["Vegetation", "Plants slow the water, hold the soil, and take up nutrients"],
          ],
        ),
      ],
      "A watershed is land. Its boundary is high ground.",
    ),
    section(
      "runoff-or-infiltration",
      "Run off, or soak in?",
      [
        "Water that soaks into the ground is infiltration. It is filtered by soil and refills groundwater. Water that flows over the surface is runoff. It can carry soil, fertilizer, oil, and waste into streams.",
        sort(
          "More runoff, or more infiltration?",
          "Think about what each change does to rainwater.",
          ["More runoff", "More infiltration"],
          [
            [
              "A forest is cut down on a hillside.",
              0,
              "There are fewer roots and leaves to slow the water.",
            ],
            [
              "A parking lot is replaced by a park.",
              1,
              "Water can soak into soil but not into pavement.",
            ],
            [
              "A new shopping center is built.",
              0,
              "Roofs and pavement do not let water through.",
            ],
            [
              "Farmers plant strips of trees along a river.",
              1,
              "Trees slow the water and give it time to soak in.",
            ],
          ],
        ),
        [
          "Upstream and downstream",
          "Pollution in one town can become the problem of another town 500 km away. That is why the towns, farms, and states of a watershed often need to plan together.",
        ],
      ],
      "Steep, bare, or paved: runoff. Gentle, planted, or sandy: infiltration.",
    ),
  ],
  terms: {
    Watershed: "All the land that drains into the same body of water.",
    Divide: "The high ground that separates two watersheds.",
    Runoff: "Water that flows over the surface of the land.",
    Infiltration: "The soaking of water into the ground.",
    "Impervious surface": "A surface, such as pavement, that water cannot pass through.",
  },
  connections: [
    {
      type: "Case study",
      title: "The Chesapeake Bay",
      body: "The watershed of the Chesapeake Bay covers parts of six states and Washington, D.C. Fertilizer and animal waste from farms far from the shore cause algae to bloom in the bay. No single state can solve the problem alone.",
      transferQuestion:
        "Name one thing that a farmer 200 km from the bay could do to help, and explain how it works.",
      feedback:
        "Plant trees or grass along the streams. The plants slow the runoff and take up nutrients before they reach the water.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
