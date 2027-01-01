import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("8.6", {
  summary: "How heated water affects aquatic ecosystems by reducing dissolved oxygen.",
  minutes: 4,
  learningGoals: [
    "STB-3.G Describe the effects of thermal pollution on aquatic ecosystems.",
  ],
  bigIdea: "Warm water holds less oxygen, and warm fish need more of it.",
  context:
    "This topic is short, but students miss it more than a quarter of the time. The trouble is one relationship: temperature up, oxygen down.",
  sections: [
    section(
      "oxygen",
      "Less oxygen when they need it most",
      [
        graph(
          "Oxygen that fresh water can hold",
          "A curve that falls from about 14.6 mg/L at 0°C to about 11.3 at 10°C, 9.1 at 20°C, and 7.5 at 30°C.",
          [0, 35],
          [0, 16],
          {
            axisLabels: { x: "°C", y: "mg/L" },
            ticks: { x: 10, y: 4 },
            functions: [{ expr: "14.652 - 0.41022*x + 0.007991*x^2 - 0.000077774*x^3" }],
            points: [
              { at: [10, 11.3], label: "11.3", position: "ne" },
              { at: [30, 7.5], label: "7.5", position: "ne" },
            ],
          },
        ),
        "Thermal pollution is a change in water temperature that harms living things. When a river warms from 10°C to 30°C, the oxygen that it can hold falls by about a third.",
        "At the same time, fish are cold-blooded, so their bodies work faster in warm water and need more oxygen. Supply falls as demand rises.",
      ],
      "Temperature up, oxygen down, need up.",
    ),
    section(
      "causes",
      "Sources and fixes",
      [
        sort(
          "Warmer or cooler?",
          "What would each do to a stream?",
          ["Warmer", "Cooler"],
          [
            [
              "A power plant returns its cooling water.",
              0,
              "The water has taken heat from the steam.",
            ],
            ["Trees along the bank are cut down.", 0, "The shade is gone."],
            [
              "Rain runs off a hot parking lot.",
              0,
              "Pavement heats the water before it reaches the stream.",
            ],
            [
              "A plant builds a cooling tower.",
              1,
              "The water loses its heat to the air first.",
            ],
            ["Willows are planted beside the water.", 1, "They shade the stream."],
          ],
        ),
        [
          "Cold can be pollution too",
          "Water from the bottom of a deep reservoir can be much colder than the river below the dam. Fish that are used to a warm river may stop breeding.",
        ],
      ],
      "Cool the water, or shade it.",
    ),
  ],
  terms: {
    "Thermal pollution": "A change in the temperature of water that harms living things.",
    "Cooling tower": "A structure in which warm water loses its heat to the air.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Two reasons, not one",
      body: "A river warms by 8°C below a power plant, and trout disappear.",
      transferQuestion: "Give two reasons that involve oxygen.",
      feedback:
        "Warm water holds less dissolved oxygen. Trout in warm water also have a faster metabolism, so they need more oxygen. Both make it harder for the fish to get enough.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
