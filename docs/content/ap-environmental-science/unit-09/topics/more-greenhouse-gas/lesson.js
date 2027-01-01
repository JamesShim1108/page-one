import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("9.4", {
  summary:
    "How rising greenhouse gas concentrations affect sea level, disease, and populations.",
  minutes: 5,
  learningGoals: [
    "STB-4.E Identify the threats to human health and the environment posed by an increase in greenhouse gases.",
  ],
  bigIdea:
    "More greenhouse gas means more heat. Seas rise, diseases move, and so do people.",
  context:
    "This topic names the consequences. The next one explains the changes in ecosystems.",
  sections: [
    section(
      "sea",
      "Why the sea rises",
      [
        table(
          "Two causes",
          ["Cause", "How it works"],
          [
            [
              "Ice on land melts",
              "water from glaciers and ice sheets flows into the sea",
            ],
            ["Thermal expansion", "warm water takes up more space than cold water"],
          ],
        ),
        [
          "Floating ice is different",
          "An ice cube that melts in a glass does not make the water overflow. In the same way, melting sea ice hardly changes sea level. Ice on land, in Greenland and Antarctica, does. For full credit, give both causes: land ice and expansion.",
        ],
        sort(
          "Does it raise the sea?",
          "Sort each change.",
          ["Raises sea level", "Hardly changes it"],
          [
            [
              "Greenland’s ice sheet melts.",
              0,
              "The ice is on land, so the water is added to the sea.",
            ],
            ["Sea ice in the Arctic melts.", 1, "It was already floating."],
            ["The ocean warms by one degree.", 0, "Water expands as it warms."],
            ["Glaciers in the Andes shrink.", 0, "This is ice on land."],
          ],
        ),
      ],
      "Land ice and warm water.",
    ),
    section(
      "people",
      "What it means for people",
      [
        "Mosquitoes that carry malaria and dengue can live farther from the equator and higher in the mountains. People there have not met these diseases before.",
        order(
          "From warming to migration",
          "Put the chain in order.",
          [
            "Greenhouse gases build up in the air.",
            "The atmosphere and the ocean warm.",
            "The sea rises and floods low land.",
            "Salt water ruins wells and fields.",
            "Families move inland or to other countries.",
          ],
          "A chain like this, with each link named, is what “explain” asks for.",
        ),
      ],
      "Disease moves toward the poles, and people move from the coasts.",
    ),
  ],
  terms: {
    "Thermal expansion":
      "The increase in volume of water, or another substance, as it warms.",
    "Ice sheet": "A very large mass of ice that covers land.",
    "Climate migration": "The movement of people because of changes in climate.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Rate and time",
      body: "At one city, the sea rises 4 mm a year. A road lies 0.6 m above the highest tide.",
      transferQuestion:
        "In how many years will the highest tide reach the road at this rate? Why might it be sooner?",
      feedback:
        "0.6 m = 600 mm. 600 ÷ 4 = 150 years. It might be sooner because the rise is getting faster, and because storms push water higher than the tide does.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
