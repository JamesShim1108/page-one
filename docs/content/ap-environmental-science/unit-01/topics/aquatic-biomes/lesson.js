import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.3", {
  summary:
    "How salt, depth, light, nutrients, and temperature shape life in fresh and salt water.",
  minutes: 8,
  learningGoals: [
    "ERT-1.C Describe the global distribution and principal environmental aspects of aquatic biomes.",
  ],
  bigIdea:
    "On land, water is often the limiting factor. In water, it is usually light, nutrients, or oxygen.",
  context: "Topic 1.2 sorted land by climate. Water needs a different set of questions.",
  sections: [
    section(
      "fresh-and-salt",
      "Freshwater and marine biomes.",
      [
        table(
          "Major aquatic biomes",
          ["Biome", "Salt", "Why it matters"],
          [
            [
              "Streams and rivers",
              "Fresh",
              "Flowing water holds a lot of oxygen; source of drinking water",
            ],
            [
              "Lakes and ponds",
              "Fresh",
              "Standing water with layers; source of drinking water",
            ],
            [
              "Marshes",
              "Fresh or salt",
              "Filter water, absorb floods, and shelter young animals",
            ],
            [
              "Estuaries",
              "Mixed",
              "Rivers meet the sea; nutrients make them very productive",
            ],
            ["Coral reefs", "Salt", "Warm, shallow, and rich in species"],
            ["Open ocean", "Salt", "Huge area; its algae take in CO₂ and release oxygen"],
          ],
        ),
        "Marine algae are small, but the ocean is enormous. Together they supply a large share of the oxygen in the atmosphere, and they remove carbon dioxide from it.",
      ],
      "Freshwater biomes supply drinking water. Marine algae supply much of the oxygen and absorb CO₂.",
    ),
    section(
      "light-and-depth",
      "Light fades with depth.",
      [
        "Photosynthesis needs light, so algae and plants live near the surface, in the photic zone. Below it is the aphotic zone, where there is too little light. Animals there depend on food that sinks from above.",
        "Turbidity is cloudiness caused by particles such as sediment or algae. High turbidity blocks light, so the photic zone is thinner.",
        order(
          "How dirt from a field can harm fish",
          "Put the chain of events in order.",
          [
            "Rain washes soil from a bare field into a lake",
            "The water becomes more turbid",
            "Less light reaches underwater plants",
            "Photosynthesis slows, and plants die",
            "The water has less oxygen, and there is less food and shelter for fish",
          ],
          "Each step causes the next. Exam answers earn credit for the links and not only for the ends of the chain.",
        ),
      ],
      "Clear water lets light go deeper. Turbid water shrinks the zone where photosynthesis can happen.",
    ),
    section(
      "what-controls-life",
      "Five factors control marine resources.",
      [
        "The distribution of marine resources, such as fish, depends on salinity, depth, turbidity, nutrient availability, and temperature.",
        "Temperature also affects oxygen. Cold water holds more dissolved oxygen than warm water, which is why trout live in cold streams.",
        "Coral reefs need warm, clear, shallow water, because corals depend on algae that live inside them and need light. The nutrient-poor open ocean has low productivity per square meter, even though it covers most of Earth’s surface.",
        sort(
          "Which factor is it?",
          "Name the main factor in each case.",
          ["Salinity", "Light", "Dissolved oxygen", "Nutrients"],
          [
            [
              "Kelp grows only in the upper 40 meters or so of the sea.",
              1,
              "Kelp needs light for photosynthesis.",
            ],
            [
              "Trout leave a stream when a power plant warms the water.",
              2,
              "Warm water holds less oxygen.",
            ],
            [
              "Few freshwater fish can live in the lower part of an estuary.",
              0,
              "The water there is saltier.",
            ],
            [
              "Fish are plentiful where cold, deep water rises and brings up nitrates.",
              3,
              "The nutrients feed algae at the base of the food web.",
            ],
          ],
        ),
      ],
      "Salinity, depth, turbidity, nutrients, and temperature decide what can live where.",
    ),
  ],
  terms: {
    Salinity: "The amount of dissolved salt in water.",
    Turbidity: "The cloudiness of water caused by suspended particles.",
    "Photic zone": "The upper layer of water, with enough light for photosynthesis.",
    "Aphotic zone":
      "The deeper layer of water, with too little light for photosynthesis.",
    Estuary: "A partly enclosed area where fresh river water mixes with salt water.",
    "Dissolved oxygen":
      "Oxygen gas mixed into water, which fish and other organisms use.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Oxygen returns in Unit 8",
      body: "Fertilizer runoff can lead to water with almost no oxygen, called a dead zone. The ideas you need are here: nutrients, light, and dissolved oxygen.",
      transferQuestion:
        "Why might clearing the forest along a river harm a coral reef near its mouth?",
      feedback:
        "Without tree roots, more soil washes into the river and out to the reef. The water becomes turbid, so less light reaches the algae that corals depend on.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
