import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "The range of conditions that an organism can tolerate, and how to interpret a tolerance graph.",
  minutes: 8,
  learningGoals: ["ERT-2.F Describe ecological tolerance."],
  bigIdea:
    "Every organism has limits. Near the middle of its range it does well, near the edges it struggles, and beyond them it dies.",
  context:
    "Topic 2.3 explained how species reach a place. Tolerance explains whether they can stay.",
  sections: [
    section(
      "tolerance-curve",
      "Read a tolerance curve in zones.",
      [
        "Ecological tolerance is the range of conditions, such as temperature, salinity, flow rate, and sunlight, that an organism can endure before injury or death.",
        graph(
          "Tolerance curve for a fish (hypothetical data)",
          "A hump-shaped curve. The population is highest near 16 degrees, falls to low levels near 8 and 24 degrees, and reaches 0 near 5 and 27 degrees.",
          [0, 32],
          [0, 110],
          {
            axisLabels: { x: "°C", y: "fish" },
            ticks: { x: 4, y: 20 },
            functions: [{ expr: "100*exp(-((x - 16)^2)/28) - 1.3", domain: [5, 27] }],
            asymptotes: [{ x: 11 }, { x: 21 }],
            points: [{ at: [16, 98.7], label: "optimum", position: "e" }],
          },
        ),
        table(
          "Zones on the curve",
          ["Zone", "On this graph", "What happens"],
          [
            ["Optimum", "About 11 to 21°C", "Organisms grow and reproduce well"],
            [
              "Stress",
              "About 5 to 11°C, and 21 to 27°C",
              "They survive but grow slowly or do not reproduce",
            ],
            ["Intolerance", "Below 5°C and above 27°C", "They die"],
          ],
        ),
        [
          "Survival is not success",
          "The full range shows where an organism can live. The optimum is narrower, and it shows where the organism does well.",
        ],
      ],
      "Optimum in the middle, stress on both sides, and death beyond the limits.",
    ),
    section(
      "individuals-and-species",
      "Tolerance applies to individuals and to species.",
      [
        "Individuals of the same species differ. One trout may survive water that kills another. This variation comes partly from genetic diversity, so the tolerance of a species is wider than that of any one member.",
        "An individual can also adjust a little within its lifetime. This is acclimatization. A fish moved slowly into warmer water may survive a temperature that would have killed it if the change had been sudden.",
        "Species with a wide range are found in more places. Species with a narrow range are often limited to a few places and are the first to disappear when conditions change.",
        sort(
          "Wide or narrow tolerance?",
          "Decide what each observation suggests.",
          ["Wide tolerance", "Narrow tolerance"],
          [
            [
              "A fish lives in rivers, in estuaries, and in the open sea.",
              0,
              "It survives a large range of salinity.",
            ],
            [
              "A coral dies when the water is 2°C warmer than usual for several weeks.",
              1,
              "A small change passes its limit.",
            ],
            [
              "A plant grows only on cold, wet cliffs.",
              1,
              "It needs particular conditions.",
            ],
            [
              "A weed grows in deserts, cities, and forests.",
              0,
              "It endures many conditions.",
            ],
          ],
        ),
      ],
      "A species’ tolerance includes the variation among its members.",
    ),
  ],
  terms: {
    "Ecological tolerance":
      "The range of conditions that an organism can endure before injury or death.",
    "Optimum range": "The conditions in which an organism grows and reproduces best.",
    "Zone of stress": "Conditions in which an organism survives but does poorly.",
    Acclimatization: "A gradual adjustment by an individual to new conditions.",
    Salinity: "The amount of dissolved salt in water.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Describe the graph with numbers",
      body: "When you describe a tolerance curve, give the variable, the range, and the units: “The population is greatest near 16°C and falls to zero below 5°C and above 27°C.”",
      transferQuestion:
        "A power plant warms a river from 18°C to 25°C. Using the graph, predict what happens to this fish.",
      feedback:
        "25°C is in the zone of stress, so the population falls sharply. A few fish may survive, but they will grow and reproduce poorly.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
