import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.2", {
  summary: "Why are cells small? Because a big one could not feed its own middle.",
  minutes: 7,
  learningGoals: [
    "2.2.A Explain the effect of surface area-to-volume ratios on the exchange of materials between cells or organisms and the environment.",
  ],
  bigIdea:
    "Everything that a cell needs comes in through its surface. Everything that needs it is in the volume.",
  context:
    "Fiveable students miss about four in ten practice questions here. Most of the mistakes come from looking at surface area alone.",
  sections: [
    section(
      "ratio",
      "Do the arithmetic once.",
      [
        image(
          "cubes",
          "Three cubes with sides of 1, 2, and 3 units. Below each are its surface area, 6, 24, and 54, its volume, 1, 8, and 27, and the ratio, 6, 3, and 2.",
          "As the side grows, the ratio shrinks.",
          [
            "The large cube has nine times the surface of the small one. Why is it worse off?",
            "It has 27 times the volume. Each unit of volume has less surface to feed it: 2 units and not 6.",
          ],
        ),
        table(
          "Cubes",
          ["Side", "Surface (6s²)", "Volume (s³)", "Ratio"],
          [
            ["1", "6", "1", "6"],
            ["2", "24", "8", "3"],
            ["3", "54", "27", "2"],
            ["4", "96", "64", "1.5"],
          ],
        ),
        [
          "Use the ratio and not the surface",
          "A larger cell always has more surface. What matters is how much surface it has for each unit of volume. The exam gives you formulas for cubes and spheres.",
        ],
      ],
      "Volume grows faster than surface, so the ratio falls.",
    ),
    section(
      "shape",
      "Beat the limit with shape.",
      [
        "Cells that must exchange a lot are seldom round. They are folded, flat, long, or covered with tiny fingers. Each shape adds surface without adding much volume.",
        table(
          "Shapes that add surface",
          ["Structure", "Where", "What it helps to exchange"],
          [
            ["Microvilli", "Cells that line the small intestine", "Food"],
            ["Root hairs", "Cells of a root", "Water and minerals"],
            ["Alveoli", "Lungs", "Oxygen and carbon dioxide"],
            [
              "Folds of the inner membrane",
              "Mitochondria",
              "Room for reactions that make ATP",
            ],
          ],
        ),
        sort(
          "Higher or lower ratio?",
          "Compared with a round cell of the same volume or a smaller one of the same shape, is the ratio higher or lower?",
          ["Higher", "Lower"],
          [
            [
              "A cell is flat like a coin.",
              0,
              "Flat shapes have more surface for their volume.",
            ],
            [
              "A round cell doubles its width and keeps its shape.",
              1,
              "Volume grows faster than surface.",
            ],
            ["A cell’s membrane folds into many fingers.", 0, "Folds add surface."],
            [
              "Two small cells join into one round cell.",
              1,
              "The new cell has the volume of both and less surface than both.",
            ],
          ],
        ),
      ],
      "Fold it, flatten it, or stretch it.",
    ),
    section(
      "whole-body",
      "Mice, elephants, and heat.",
      [
        "The same rule applies to whole animals. A mouse has a high ratio, so it loses heat quickly. It must burn food fast to stay warm. An elephant has a low ratio and holds its heat. Its thin, wide ears help it to let some go.",
        "As a rule, smaller animals have a higher metabolic rate for each gram of body mass.",
        [
          "Per gram",
          "An elephant uses far more energy in a day than a mouse does. But each gram of mouse uses more than each gram of elephant. Look for the words “per unit of mass.”",
        ],
      ],
      "Small bodies lose heat faster for their size.",
    ),
  ],
  terms: {
    "Surface area-to-volume ratio":
      "The amount of surface that an object has for each unit of its volume.",
    Microvilli: "Tiny folds of a cell’s membrane that add surface.",
    "Metabolic rate": "The speed at which an organism uses energy.",
  },
  connections: [
    {
      type: "In the kitchen",
      title: "Why you cut potatoes into fries",
      body: "A whole potato takes an hour to bake. Cut into thin strips, it cooks in minutes. It is the same potato with the same volume.",
      transferQuestion: "Explain this with surface area and volume.",
      feedback:
        "Cutting adds new surface, but the total volume stays the same, so the ratio goes up. Heat enters through the surface, and now no part of the potato is far from it.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
