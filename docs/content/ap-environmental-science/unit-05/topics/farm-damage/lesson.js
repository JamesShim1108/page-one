import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.4", {
  summary:
    "Plowing, burning, and fertilizing all help this year’s crop. Each can hurt the land that next year’s crop needs.",
  minutes: 6,
  learningGoals: [
    "EIN-2.D Describe agricultural practices that cause environmental damage.",
  ],
  bigIdea:
    "Three common practices, tilling, slash-and-burn, and heavy use of fertilizer, trade long-term soil and water quality for a quick gain.",
  context:
    "The course description names exactly three practices for this topic. Learn the chain of effects for each one.",
  sections: [
    section(
      "tilling",
      "Tilling",
      [
        "To till is to turn over the soil before planting. It kills weeds and loosens the ground. It also breaks up the clumps and roots that hold the soil together, so wind and rain carry it away.",
        "Tilling lets air into the soil too. Decomposers then break down organic matter faster and release carbon dioxide. Over the years, the soil loses the humus that held its water and nutrients.",
      ],
      "Loose soil blows away, washes away, and loses its carbon.",
    ),
    section(
      "slash",
      "Slash-and-burn",
      [
        order(
          "The life of a slash-and-burn field",
          "Put the steps in order.",
          [
            "Farmers cut the forest and let the plants dry.",
            "They burn the plants, and the ash adds nutrients to the soil.",
            "Crops grow well for a few years.",
            "Rain washes the nutrients away, and harvests shrink.",
            "Farmers leave the field and clear a new one.",
          ],
          "In a rainforest, most of the nutrients are in the plants and not in the soil. The ash is a gift that can be given once.",
        ),
        "With few people and long rests, the forest can grow back. With more people, the rests become shorter, and the land does not recover. Burning also releases carbon dioxide and destroys habitat.",
      ],
      "A few good harvests, and then a new piece of forest.",
    ),
    section(
      "fertilizer",
      "Fertilizer",
      [
        table(
          "Two kinds of fertilizer",
          ["Compare", "Inorganic (synthetic)", "Organic"],
          [
            [
              "Made from",
              "minerals and nitrogen fixed in factories",
              "manure, compost, or plants",
            ],
            ["Nutrients", "released at once, in exact amounts", "released slowly"],
            [
              "Effect on soil",
              "adds no organic matter",
              "adds organic matter and helps soil hold water",
            ],
            [
              "Main risk",
              "washes away easily",
              "can carry bacteria, and also washes away if overused",
            ],
          ],
        ),
        "Plants cannot take up all of the fertilizer at once. The rest runs into streams or sinks into groundwater. In a lake, it feeds a bloom of algae. The algae die, bacteria break them down and use up the oxygen, and fish suffocate. You will study this chain in Unit 8.",
        [
          "Do not mix up the two kinds",
          "Synthetic fertilizer feeds the plant. It does not improve the structure of the soil. Only organic matter does that.",
        ],
      ],
      "What the crop does not use, the river receives.",
    ),
  ],
  terms: {
    Tilling: "Turning over and loosening soil before planting.",
    "Slash-and-burn farming":
      "Cutting and burning plants to clear land and add nutrients for crops.",
    "Inorganic fertilizer": "Fertilizer made in factories or from mined minerals.",
    "Organic fertilizer":
      "Fertilizer that comes from living things, such as manure or compost.",
  },
  connections: [
    {
      type: "Case study",
      title: "The Dust Bowl",
      body: "In the 1920s, farmers plowed up millions of hectares of grass on the southern Great Plains. In the 1930s, a long drought came, and the wind carried the soil away in black clouds.",
      transferQuestion:
        "Drought was common on the plains before. Why was this one so much worse?",
      feedback:
        "The deep roots of the grass had held the soil through earlier droughts. Tilling removed the roots and left loose, bare soil. The drought was natural, but the disaster came from the way that the land was used.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
