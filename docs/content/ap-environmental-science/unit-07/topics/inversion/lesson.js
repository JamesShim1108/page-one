import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("7.3", {
  summary:
    "Warm air rises and carries smoke away. Put a lid of warm air on top, and the smoke stays with you.",
  minutes: 5,
  learningGoals: [
    "STB-2.C Describe thermal inversion and its relationship with pollution.",
  ],
  bigIdea:
    "In an inversion, air near the ground is cooler than the air above it. Cool air does not rise, so pollution is trapped.",
  context:
    "The skill here is reading a diagram of the atmosphere. Check where the warm layer is.",
  sections: [
    section(
      "lid",
      "Normal, and upside down",
      [
        image(
          "inversion",
          "Two valleys with a city. On a normal day, warm air lies at the bottom, with cool and cold air above, and smoke rises and spreads. In an inversion, cold air lies at the bottom with a warm layer above it, and smoke collects over the city.",
          "A normal day and a thermal inversion. Original drawing by Page One.",
          [
            "What stops the smoke in the second picture?",
            "The warm layer. The cold air below is denser, so it cannot rise through warmer, lighter air. It stays near the ground with its smoke.",
          ],
        ),
        "On most days, the ground warms the air next to it. The warm air rises, cools, and mixes, and pollution goes with it. In a thermal inversion, the order is reversed: cooler air lies at the surface, under a layer of warmer air.",
        [
          "Where is the warm air?",
          "Some students write that warm air at the ground traps pollution. That is a normal day, when pollution escapes. In an inversion, the warm air is above.",
        ],
      ],
      "Cold below, warm above, smoke trapped.",
    ),
    section(
      "when",
      "When and where",
      [
        "Clear, calm nights cool the ground quickly, so inversions often form by morning. Valleys are at risk, because cold air sinks into them and hills block the wind.",
        sort(
          "More likely or less likely?",
          "Would each condition help an inversion to form and last?",
          ["More likely", "Less likely"],
          [
            [
              "A clear, still winter night",
              0,
              "The ground loses heat quickly, and no wind mixes the air.",
            ],
            ["A strong wind", 1, "Wind mixes the layers."],
            ["A city in a deep valley", 0, "Cold air collects at the bottom."],
            [
              "Sunlight that heats the ground at noon",
              1,
              "The ground warms the air, which rises again.",
            ],
          ],
        ),
        [
          "It does not make pollution",
          "An inversion only traps what is already there. In a place with no smoke, you would have a cold, clear morning.",
        ],
      ],
      "Calm, clear nights and valleys.",
    ),
  ],
  terms: {
    "Thermal inversion":
      "A condition in which air near the ground is cooler than the air above it.",
    "Temperature gradient": "The change in temperature with height or distance.",
  },
  connections: [
    {
      type: "Case study",
      title: "Five days in London",
      body: "In December 1952, an inversion lay over London. People burned more coal to keep warm. The smoke could not rise, and thousands died.",
      transferQuestion:
        "Use the two causes in this story to explain why the smog became so deadly.",
      feedback:
        "The coal fires released sulfur dioxide and soot, and the inversion kept them near the ground, where people breathed them for days. Without the inversion, the smoke would have spread. Without the coal, there would have been little to trap.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
