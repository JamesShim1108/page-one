import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("6.4", {
  summary:
    "How the distribution of coal, oil, natural gas, and ores depends on geologic history.",
  minutes: 4,
  learningGoals: ["ENG-3.D Identify where natural energy resources occur."],
  bigIdea: "The geologic past of a region decides which energy resources it has today.",
  context:
    "This is a short topic, and its skill is reading maps. Look for patterns and link them to how each resource formed.",
  sections: [
    section(
      "past",
      "Ancient places, modern fuel",
      [
        table(
          "Why resources are where they are",
          ["Resource", "It formed where", "So look in"],
          [
            [
              "Coal",
              "thick plants grew in swamps and were buried",
              "places that were once warm, wet lowlands",
            ],
            [
              "Oil and gas",
              "tiny sea creatures sank and were buried in mud",
              "old sea floors, on land or offshore",
            ],
            [
              "Metal ores",
              "hot fluids and magma left minerals in rock",
              "places with old plate boundaries or volcanoes",
            ],
          ],
        ),
        "Continents move, so the place itself may look nothing like its past. There is coal in Antarctica, because it was once warm enough for forests.",
        sort(
          "What was here long ago?",
          "Match each resource with the past of the place.",
          ["A swamp with thick plants", "The floor of a sea"],
          [
            [
              "A coal seam in Pennsylvania",
              0,
              "Swamp plants were buried and pressed there.",
            ],
            [
              "Oil under the Persian Gulf",
              1,
              "Remains of tiny sea life collected in mud.",
            ],
            [
              "Natural gas in North Dakota shale",
              1,
              "The shale began as mud on a sea floor.",
            ],
            ["Lignite in Germany", 0, "Lignite is young coal and also began as plants."],
          ],
        ),
      ],
      "Swamps made coal. Seas made oil and gas.",
    ),
    section(
      "effects",
      "Uneven, so we trade and argue",
      [
        "Because energy resources are not spread evenly, some countries sell and others must buy. A country with little fuel of its own can lose its supply if a seller cuts it off. This gives some countries a strong reason to build wind and solar farms, whose energy arrives without a ship.",
        [
          "A map skill",
          "If a question shows a map of coal or oil, describe the pattern first, with place names or directions. Then explain it with geologic history.",
        ],
      ],
      "Not everyone has it, so everyone cares who does.",
    ),
  ],
  terms: {
    "Geologic history":
      "The events that shaped the rocks and land of a place over millions of years.",
    Shale: "A rock made from mud that can hold oil or natural gas.",
    Reserve: "The amount of a resource that is known and can be taken out at a profit.",
  },
  connections: [
    {
      type: "Course link",
      title: "Plate tectonics at work",
      body: "The eastern United States and western Europe both have large beds of coal of about the same age.",
      transferQuestion: "How could plate tectonics explain this?",
      feedback:
        "When the coal formed, about 300 million years ago, the two regions lay close together near the equator, in one large continent. Warm swamps covered both. The plates later moved apart and opened the Atlantic Ocean.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
