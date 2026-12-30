import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.1", {
  summary:
    "How plate boundaries produce mountains, earthquakes, and volcanoes, and how to locate them on a map.",
  minutes: 9,
  learningGoals: [
    "ERT-4.A Describe the geological changes and events that occur at convergent, divergent, and transform plate boundaries.",
  ],
  bigIdea:
    "Earth’s surface is broken into plates that move a few centimeters each year. Most earthquakes and volcanoes happen where plates meet.",
  context:
    "Units 1 to 3 were about living things. This unit is about the land, air, and water that they depend on. It begins underground.",
  sections: [
    section(
      "three-boundaries",
      "Together, apart, or past each other.",
      [
        image(
          "plate-boundaries",
          "Three panels. A: an ocean plate moves toward a continent and slides down under it, and a volcano stands on the edge of the continent. B: two plates move apart under the ocean, and hot rock rises between them. C: seen from above, two plates slide past each other in opposite directions, and a road that crosses the line between them is broken and offset.",
          "Plates that meet, separate, and slide, drawn by Page One.",
          [
            "In which panel would you expect earthquakes but no volcano? Why?",
            "C. The plates slide past each other. No plate sinks and melts, and no gap opens for hot rock to rise through.",
          ],
        ),
        table(
          "The three kinds of plate boundaries",
          ["Boundary", "Movement", "What you find there"],
          [
            [
              "Convergent (A)",
              "Toward each other",
              "Mountains, island arcs, volcanoes, and earthquakes",
            ],
            [
              "Divergent (B)",
              "Away from each other",
              "Seafloor spreading, rift valleys, volcanoes, and earthquakes",
            ],
            ["Transform (C)", "Sideways past each other", "Earthquakes"],
          ],
        ),
        "When an ocean plate meets a continental plate, the ocean plate is denser, so it sinks. This is subduction. As it sinks, it causes rock above it to melt, and volcanoes form. When two ocean plates meet, the volcanoes can build a curved line of islands, an island arc. When two continents meet, neither sinks easily, and the land is pushed up into high mountains, such as the Himalayas.",
        sort(
          "Which kind of boundary?",
          "Match each feature with the boundary where it forms.",
          ["Convergent", "Divergent", "Transform"],
          [
            [
              "The Himalayas, where two continents collide",
              0,
              "Neither continent sinks, so the land is pushed up.",
            ],
            [
              "The Mid-Atlantic Ridge, where new seafloor forms",
              1,
              "Plates move apart, and hot rock fills the gap.",
            ],
            [
              "The San Andreas Fault in California",
              2,
              "Two plates slide past each other.",
            ],
            [
              "The islands of Japan, an arc of volcanoes",
              0,
              "One plate sinks under another.",
            ],
            ["A rift valley in East Africa", 1, "The continent is being pulled apart."],
          ],
        ),
      ],
      "Convergent: collide. Divergent: divide. Transform: slide.",
    ),
    section(
      "quakes-and-maps",
      "Earthquakes, hot spots, and maps.",
      [
        "Rough rocks along a fault can lock together while the plates go on moving. Stress builds up for years. When it becomes greater than the strength of the lock, the rocks slip suddenly, and the stored energy is released as an earthquake.",
        "If you mark earthquakes and volcanoes on a world map, they draw the edges of the plates. The Ring of Fire around the Pacific Ocean is the best-known example.",
        [
          "Volcanoes in the middle of a plate",
          "Hawaii is far from any boundary. It sits over a hot spot, where very hot rock rises from deep in the mantle. As the plate moves over the spot, it carries the old volcanoes away, and a chain of islands forms.",
        ],
        "Plate movement also matters for life. Volcanic rock weathers into rich soil, and mountains change the climate, as you will see in Topic 4.8.",
      ],
      "Locked fault + stress = earthquake. Hot spots explain volcanoes far from a boundary.",
    ),
  ],
  terms: {
    "Convergent boundary": "A place where two plates move toward each other.",
    "Divergent boundary": "A place where two plates move apart.",
    "Transform boundary": "A place where two plates slide past each other.",
    Subduction: "The sinking of one plate under another.",
    "Seafloor spreading": "The formation of new ocean floor as plates move apart.",
    "Hot spot":
      "A place where very hot rock rises from deep in the mantle, often far from a plate boundary.",
    "Island arc":
      "A curved line of volcanic islands formed where one ocean plate sinks under another.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Volcanoes are not only at convergent boundaries",
      body: "Most of Earth’s volcanic activity is under the sea, at divergent boundaries. The boundary with earthquakes but no volcanoes is the transform boundary.",
      transferQuestion:
        "A map shows a line of volcanoes along the coast of a continent and a deep trench in the ocean beside it. Which kind of boundary is this?",
      feedback:
        "A convergent boundary. An ocean plate sinks under the continent at the trench.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
