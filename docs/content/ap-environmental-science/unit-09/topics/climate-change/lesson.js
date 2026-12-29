import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("9.5", {
  summary:
    "Bubbles in old ice hold samples of old air. They show how closely carbon dioxide and temperature move together.",
  minutes: 9,
  learningGoals: [
    "STB-4.F Explain how changes in climate, both short- and long-term, impact ecosystems.",
  ],
  bigIdea:
    "The climate has always changed, but some changes feed on themselves. At the poles, warming causes more warming.",
  context:
    "This is the longest topic in the unit. The most important skill is to explain a feedback loop, step by step.",
  sections: [
    section(
      "record",
      "How we know the past",
      [
        "Snow that falls in Antarctica traps air as it turns to ice. Scientists drill long cores and measure the carbon dioxide in the bubbles. The ice also holds clues to the temperature. The two have risen and fallen together for 800,000 years, through many ice ages.",
        "The difference now is speed. For all of that time, carbon dioxide stayed below about 300 parts per million. Today, it is over 420.",
      ],
      "Ice cores: old air, old temperatures.",
    ),
    section(
      "feedback",
      "Warming that feeds itself",
      [
        image(
          "ice-loop",
          "Five boxes in a circle joined by arrows: the air warms, ice melts, dark water shows, more sunlight is absorbed, the water warms the air. In the middle: each turn makes the next one stronger.",
          "The loop of ice and sunlight. Original drawing by Page One.",
          [
            "Why do the poles warm faster than the tropics?",
            "There is little ice to lose in the tropics. At the poles, white ice gives way to dark water or land, which takes in far more sunlight.",
          ],
        ),
        "White surfaces reflect sunlight. This property is called albedo, and snow has a high one. When ice melts, dark water takes its place and absorbs the energy, so there is more warming and more melting. This is a positive feedback loop.",
        "A second loop runs in the tundra. Its frozen soil, permafrost, holds dead plants from thousands of years ago. When it thaws, microbes break them down and release methane and carbon dioxide, which cause more warming.",
        [
          "Positive does not mean good",
          "In science, positive feedback makes a change larger, and negative feedback makes it smaller. Both words describe the direction and not the value.",
        ],
      ],
      "Less ice, less reflection, more heat, less ice.",
    ),
    section(
      "effects",
      "What changes for ecosystems",
      [
        table(
          "From cause to effect",
          ["Change", "Effect on ecosystems"],
          [
            ["Sea ice melts", "polar bears and seals lose their place to hunt and rest"],
            [
              "Sea level rises",
              "new shallow habitat forms on flooded land, but deeper communities get too little light",
            ],
            ["Winds and Hadley cells shift", "rain moves, and dry zones grow"],
            ["Ocean currents slow or move", "coasts may become colder, warmer, or drier"],
            ["Soil becomes hotter and drier", "it erodes more easily and grows less"],
          ],
        ),
        sort(
          "Gain or loss for ocean life?",
          "Rising seas affect communities in different ways.",
          ["Likely gain", "Likely loss"],
          [
            [
              "Land at the coast is flooded and becomes a shallow bay.",
              0,
              "Light reaches the bottom, so new communities can grow.",
            ],
            [
              "Seagrass that was at the limit of the light is now deeper.",
              1,
              "It no longer gets enough light for photosynthesis.",
            ],
            [
              "Seals that raise their young on ice find open water.",
              1,
              "The habitat that they need has melted.",
            ],
            [
              "Fish move into a new marsh behind the old beach.",
              0,
              "The flooded marsh is a new nursery.",
            ],
          ],
        ),
      ],
      "Name the change, then the habitat, then the species.",
    ),
  ],
  terms: {
    "Positive feedback loop":
      "A chain of effects in which a change causes more of the same change.",
    Albedo: "The share of sunlight that a surface reflects.",
    Permafrost: "Soil that stays frozen all year.",
    "Ice core": "A long cylinder of ice that holds air and other evidence from the past.",
    "Photic zone":
      "The upper layer of water, where there is enough light for photosynthesis.",
    "Ocean conveyor belt":
      "The system of currents that carries heat around the world’s oceans.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Write the loop",
      body: "“Explain how the thawing of tundra can lead to further warming.”",
      transferQuestion: "Answer in three sentences.",
      feedback:
        "As the Arctic warms, frozen soil thaws. Microbes then break down the dead plants in it and release methane and carbon dioxide. These greenhouse gases trap more heat, so the Arctic warms further and more soil thaws.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9", "noaa-cores"],
});
