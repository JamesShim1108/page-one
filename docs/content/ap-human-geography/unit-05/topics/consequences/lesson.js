import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.10", {
  summary:
    "Terraces last for a thousand years. An inland sea can vanish in forty. Both are results of farming.",
  minutes: 8,
  learningGoals: [
    "IMP-5.A Explain how agricultural practices have environmental and societal consequences.",
  ],
  bigIdea: "Farming changes the land, and the changed land then changes how people live.",
  context:
    "For every item in this lesson, practice saying three things: the practice, the effect, and a place.",
  sections: [
    section(
      "changing",
      "Reshaping the land",
      [
        table(
          "Seven practices",
          ["Practice", "How it changes the land", "Where"],
          [
            [
              "Slash and burn",
              "clears forest, and ash feeds the soil",
              "the Amazon, Indonesia",
            ],
            ["Terracing", "turns slopes into flat steps", "the Philippines, Peru"],
            ["Irrigation", "brings water to dry land", "California, Egypt"],
            ["Deforestation", "removes forest for crops or cattle", "Brazil"],
            ["Draining wetlands", "turns marsh into fields", "Florida, the Netherlands"],
            [
              "Shifting cultivation",
              "leaves a patchwork of fields and young forest",
              "central Africa",
            ],
            [
              "Pastoral nomadism",
              "keeps grassland open, or strips it if there are too many animals",
              "the Sahel, Mongolia",
            ],
          ],
        ),
        "None of these is good or bad in itself. Slash and burn worked for centuries when few people used much forest. With more people, plots are cleared again before they recover.",
      ],
      "Practice, effect, place.",
    ),
    section(
      "land",
      "When it goes wrong",
      [
        sort(
          "Name the damage",
          "Choose the effect that each case shows.",
          ["Salinization", "Desertification", "Water pollution", "Land cover change"],
          [
            [
              "White crust appears on fields that have been watered for years in a dry valley.",
              0,
              "Water evaporates and leaves its salt.",
            ],
            [
              "Goats eat every plant at the edge of a dry region, and the soil blows away.",
              1,
              "Usable dry land becomes desert.",
            ],
            [
              "Algae cover a lake below a hog farm.",
              2,
              "Waste and fertilizer feed the algae.",
            ],
            [
              "Rain forest becomes a soybean field.",
              3,
              "One kind of cover replaces another.",
            ],
          ],
        ),
        "The Aral Sea, between Kazakhstan and Uzbekistan, was once the fourth-largest lake in the world. From the 1960s, its rivers were turned aside to grow cotton. Most of the sea is gone. Fishing boats lie on their sides in the sand.",
        "Farmers can also protect the land. They plow along the curve of a hill, plant rows of trees against the wind, leave stalks on the field, and water crops drop by drop at the roots.",
      ],
      "Salt, sand, algae, and lost forest.",
    ),
    section(
      "society",
      "How people change too",
      [
        "When incomes rise, diets change. People eat more meat, sugar, and packaged food. Meat needs much more land and water than grain does, because the animals have to eat first.",
        "The purpose of farming changes as well. A family that grew food for itself may begin to grow flowers for export. It earns money, but it has to buy its food. In many places, women grew the food and men now sell the cash crop, so women can lose both their land and their say.",
      ],
      "Diet, women’s roles, and purpose.",
    ),
  ],
  terms: {
    Desertification:
      "The change of dry but usable land into desert, often through overgrazing, clearing, and drought.",
    "Soil salinization":
      "The buildup of salt in soil, often because of irrigation in a dry place.",
    "Land cover change":
      "The replacement of one kind of surface, such as forest, with another, such as fields.",
    "Slash and burn":
      "The clearing of land by cutting and burning plants before planting.",
    Terrace: "A flat step cut into a slope for farming.",
    Deforestation: "The clearing of forest for another use.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Three parts",
      body: "A student writes, “Irrigation is bad for the environment.”",
      transferQuestion: "Rewrite it with a practice, an effect, and a place.",
      feedback:
        "“In the dry valleys of California, heavy irrigation can cause salinization. The water evaporates and leaves salt in the soil, and in time crops no longer grow well.” It is longer, but every part of it could earn a point.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
