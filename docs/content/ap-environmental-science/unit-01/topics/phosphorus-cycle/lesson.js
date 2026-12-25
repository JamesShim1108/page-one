import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.6", {
  summary:
    "Why the phosphorus cycle is slow, has no gas phase, and often controls life in lakes.",
  minutes: 8,
  learningGoals: [
    "ERT-1.F Explain the steps and reservoir interactions in the phosphorus cycle.",
  ],
  bigIdea:
    "Phosphorus starts in rock and moves by water. It never travels as a gas, so it moves slowly and is often in short supply.",
  context:
    "You have seen two cycles with a large gas reservoir. This one is different, and exam questions like to ask how.",
  sections: [
    section(
      "from-rock",
      "It begins with rock.",
      [
        "Every cell needs phosphorus for DNA and for ATP, the molecule that carries energy. The main reservoirs are rock and ocean sediments.",
        "Rain and weather slowly break rock down and release phosphate (PO₄³⁻). Plants absorb it from soil, and animals get it by eating plants. When organisms die, decomposers return it to the soil.",
        order(
          "The slow journey of phosphorus",
          "Put the steps in order, starting on land.",
          [
            "Weathering releases phosphate from rock",
            "Plants take up phosphate from the soil",
            "Animals eat the plants",
            "Decomposers return phosphate to the soil",
            "Rain carries some of it to the sea, where it settles in sediment",
            "Over millions of years, the sediment becomes rock and is lifted up",
          ],
          "The living part of the cycle takes days to years. The rock part takes millions of years.",
        ),
      ],
      "Weathering of rock is the slow step that supplies phosphorus.",
    ),
    section(
      "no-gas",
      "There is no gas phase to speak of.",
      [
        table(
          "How three cycles compare",
          ["Question", "Carbon", "Nitrogen", "Phosphorus"],
          [
            ["Large gas reservoir?", "Yes, CO₂", "Yes, N₂", "No"],
            ["Main reservoir", "Rock and sediment", "Atmosphere", "Rock and sediment"],
            ["Do plants need bacteria to get it?", "No", "Yes, for fixation", "No"],
          ],
        ),
        "Without a gas phase, wind cannot spread phosphorus widely the way it spreads CO₂. A place that loses its phosphorus must wait for more rock to weather.",
        "So phosphorus is often the limiting nutrient, especially in freshwater. In salt water, it is more often nitrogen.",
        [
          "Common mistake",
          "Never write that phosphorus returns to the atmosphere. It is one of the most frequent errors on this topic.",
        ],
      ],
      "No atmospheric reservoir, slow weathering, and so a limiting nutrient in many lakes.",
    ),
    section(
      "too-much",
      "Too much is a problem too.",
      [
        "People mine phosphate rock to make fertilizer. Runoff from farms, animal waste, and some detergents carry extra phosphorus into lakes. When a limiting nutrient is suddenly plentiful, algae grow fast. This is the start of eutrophication.",
        image(
          "algal-bloom",
          "A satellite view of the western end of Lake Erie. Bright green swirls cover much of the water, and farm fields surround the lake.",
          "An algal bloom in western Lake Erie, seen by the Landsat 8 satellite in September 2017.",
          [
            "Look at the land around the lake. What do you see that might explain the green water?",
            "The land is covered with a grid of farm fields. Rain can wash fertilizer from fields into rivers that flow into the lake, and the phosphorus feeds the algae.",
          ],
        ),
        sort(
          "Carbon, nitrogen, or phosphorus?",
          "Decide which cycle each statement describes.",
          ["Carbon", "Nitrogen", "Phosphorus"],
          [
            [
              "Its main supply to living things is the weathering of rock.",
              2,
              "Phosphate is released from rock.",
            ],
            [
              "Bacteria must convert it from a gas before plants can use it.",
              1,
              "This is nitrogen fixation.",
            ],
            [
              "Burning fossil fuels adds it to the air as a gas.",
              0,
              "Combustion releases CO₂.",
            ],
            [
              "It usually limits algae in freshwater lakes.",
              2,
              "Adding phosphorus to a lake often causes a bloom.",
            ],
          ],
        ),
      ],
      "Extra phosphorus in a lake removes the limit on algae and can cause a bloom.",
    ),
  ],
  terms: {
    Phosphate: "The form of phosphorus that plants absorb, PO₄³⁻.",
    Weathering:
      "The slow breakdown of rock by water, wind, temperature, and living things.",
    Sediment: "Particles that settle at the bottom of water.",
    Eutrophication:
      "Rapid growth of algae caused by extra nutrients, which can lead to low oxygen.",
    Runoff: "Water that flows over land and carries materials with it.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "What happens after the bloom",
      body: "Unit 8 continues the story. When the algae die, decomposers use up the oxygen in the water, and fish can suffocate.",
      transferQuestion:
        "Why does adding phosphorus affect a lake more than adding extra carbon dioxide?",
      feedback:
        "Phosphorus is usually the limiting nutrient in a lake. Algae already have enough CO₂, so more of it changes little.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
