import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("2.7", {
  summary:
    "How a community rebuilds after a disturbance, and which species reveal or control its condition.",
  minutes: 11,
  learningGoals: [
    "ERT-2.I Describe ecological succession.",
    "ERT-2.J Describe the effect of ecological succession on ecosystems.",
  ],
  bigIdea:
    "After a disturbance, species replace one another in a rough order. Each group changes the place and makes it possible for the next to live there.",
  context: "Topic 2.5 described disruptions. Succession is what happens afterward.",
  sections: [
    section(
      "two-types",
      "The difference is soil.",
      [
        "Ecological succession is the gradual change in the species of a community over time. There are two main types.",
        table(
          "Primary and secondary succession",
          ["Feature", "Primary", "Secondary"],
          [
            ["Starts with", "Bare rock, with no soil", "Soil that is still in place"],
            [
              "Occurs after",
              "A lava flow or a retreating glacier",
              "A fire, a storm, or an abandoned farm",
            ],
            [
              "Pioneer species",
              "Lichens and mosses",
              "Grasses and other fast-growing plants",
            ],
            ["Speed", "Slow, often hundreds of years", "Faster, often decades"],
          ],
        ),
        [
          "It is not about how bad it was",
          "A fierce fire that kills every tree but leaves the soil starts secondary succession. A small lava flow starts primary succession.",
        ],
        sort(
          "Primary or secondary?",
          "Look for soil.",
          ["Primary", "Secondary"],
          [
            ["A volcano forms a new island.", 0, "New rock has no soil."],
            [
              "A farmer stops planting a field.",
              1,
              "The soil remains, along with seeds.",
            ],
            [
              "A glacier melts and exposes bare rock.",
              0,
              "The ice scraped away any soil.",
            ],
            [
              "A hurricane knocks down a forest.",
              1,
              "The trees fall, and the soil stays.",
            ],
          ],
        ),
      ],
      "No soil: primary. Soil left: secondary.",
    ),
    section(
      "stages",
      "Each stage prepares the next.",
      [
        image(
          "succession",
          "Six panels in order. 1: bare gray rock. 2: rock with patches of lichen and a thin line of soil. 3: grasses on a thicker layer of soil. 4: shrubs. 5: young pine trees with shrubs below. 6: a tall mixed forest on the deepest soil.",
          "Primary succession in six stages, drawn by Page One: rock, lichens and mosses, grasses, shrubs, fast-growing trees, and mature forest.",
          [
            "Besides the plants, what else changes from panel 1 to panel 6?",
            "The soil gets deeper. Lichens break down rock, and dead plants add organic matter, so each stage makes it possible for larger plants to grow.",
          ],
        ),
        "Pioneer species are the first to colonize a bare place. They tolerate harsh conditions, spread easily, and grow fast. Lichens release acids that break down rock and begin to form soil.",
        order(
          "What pioneers make possible",
          "Put the steps in order for bare rock.",
          [
            "Lichens grow on the rock and release acids",
            "Bits of rock and dead lichen form thin soil",
            "Grasses take root",
            "Shrubs and sun-loving trees shade out the grasses",
            "Shade-tolerant trees replace the first trees",
          ],
          "Each group changes the light or the soil in a way that favors the next.",
        ),
        "Over time, total biomass and species richness generally increase. Net productivity rises quickly in the early and middle stages, when plants are growing fast, and then levels off or falls in a mature forest, where respiration uses most of what is made.",
      ],
      "Biomass and species richness generally rise as succession goes on.",
    ),
    section(
      "keystone-and-indicator",
      "Some species matter more than their numbers suggest.",
      [
        "A keystone species has activities that strongly shape the whole community, even if it is not common. Sea otters eat sea urchins. Without otters, urchins eat the kelp, and the many species that live in the kelp disappear.",
        "An indicator species shows something about the quality of an ecosystem by its presence, its number, or the chemicals in its body. Mayfly larvae need clean water with plenty of oxygen, so finding them suggests that a stream is healthy.",
        sort(
          "Pioneer, keystone, or indicator?",
          "Choose the role that each description fits best.",
          ["Pioneer", "Keystone", "Indicator"],
          [
            [
              "Lichens grow on a new lava flow.",
              0,
              "They are the first to colonize bare rock.",
            ],
            [
              "Beavers build dams that create ponds for dozens of species.",
              1,
              "Their activity shapes the whole community.",
            ],
            [
              "The number of frogs falls as a pond becomes polluted.",
              2,
              "The change in frogs reveals the change in the water.",
            ],
            [
              "Wolves keep elk from eating all of the young willows.",
              1,
              "Their effect is large for their number.",
            ],
          ],
        ),
      ],
      "Keystone species shape a community. Indicator species reveal its condition.",
    ),
  ],
  terms: {
    "Ecological succession":
      "The gradual change in the species of a community over time.",
    "Primary succession": "Succession that begins where there is no soil.",
    "Secondary succession":
      "Succession that begins where soil remains after a disturbance.",
    "Pioneer species": "The first species to colonize a bare or disturbed place.",
    "Keystone species":
      "A species whose activities strongly determine the structure of a community.",
    "Indicator species":
      "A species that shows some aspect of the quality of an ecosystem.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Keystone does not mean most common",
      body: "The most abundant species in a community is often called dominant. A keystone species may be rare. Its effect is large compared with its numbers.",
      transferQuestion:
        "After a wildfire, a hillside is covered with grasses in two years and pine seedlings in ten. Which type of succession is it?",
      feedback:
        "Secondary. The fire removed the plants, but the soil and some seeds and roots remained.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "albert-succession"],
});
