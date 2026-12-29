import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.8", {
  summary:
    "How to measure the energy that producers capture, and how much is left for everyone else.",
  minutes: 9,
  learningGoals: [
    "ENG-1.A Explain how solar energy is acquired and transferred by living organisms.",
  ],
  bigIdea:
    "Gross productivity is a plant’s paycheck. Net productivity is what is left after it pays its own bills, and that is all the rest of the food web can live on.",
  context:
    "The cycles in Topics 1.4 to 1.7 followed matter. The rest of the unit follows energy.",
  sections: [
    section(
      "gross-and-net",
      "Gross minus respiration equals net.",
      [
        "Primary productivity is the rate at which producers use sunlight to make organic compounds.",
        "Gross primary productivity (GPP) is the total rate of photosynthesis in an area. Producers use some of that energy for their own cellular respiration. What is left is net primary productivity (NPP).",
        "NPP = GPP − respiration",
        "Productivity is measured in units of energy per unit area per unit time, such as kilocalories per square meter per year (kcal/m²/yr).",
        table(
          "Finding NPP in one meadow",
          ["Quantity", "Value (kcal/m²/yr)"],
          [
            ["GPP", "8,000"],
            ["Respiration by the plants", "4,500"],
            ["NPP", "8,000 − 4,500 = 3,500"],
          ],
        ),
        [
          "Which one do consumers get?",
          "NPP. Energy that a plant used in respiration left as heat, so nothing can eat it.",
        ],
      ],
      "NPP = GPP − R, and NPP is the energy available to consumers.",
    ),
    section(
      "comparing-ecosystems",
      "Productivity depends on light, water, warmth, and nutrients.",
      [
        "Tropical rainforests, swamps, marshes, and estuaries have high NPP. Deserts, tundra, and the open ocean have low NPP.",
        sort(
          "High or low NPP?",
          "Think about what might limit the producers in each place.",
          ["High NPP", "Low NPP"],
          [
            ["Tropical rainforest", 0, "It is warm, wet, and sunny all year."],
            ["Desert", 1, "Water limits growth."],
            ["Estuary", 0, "Rivers bring a steady supply of nutrients."],
            [
              "Open ocean",
              1,
              "There are few nutrients at the surface, so NPP per square meter is low.",
            ],
            ["Tundra", 1, "Cold and a short growing season limit growth."],
          ],
        ),
        "Watch the units. Per square meter, the open ocean is low. But it is so large that its total production is very high.",
      ],
      "Find the limiting factor, and you can predict the productivity.",
    ),
    section(
      "light-in-water",
      "Water filters light.",
      [
        "In water, light fades with depth, and colors fade at different rates. Most red light is absorbed in the upper 1 meter. Blue light goes deeper than 100 meters, but only in the clearest water.",
        graph(
          "A model of light in clear water: share of surface light left at each depth",
          "Two falling curves. The red curve drops to near zero within a few meters. The blue curve falls slowly.",
          [0, 100],
          [0, 100],
          {
            ticks: { x: 20, y: 20 },
            axisLabels: { x: "depth (m)", y: "%" },
            functions: [
              {
                expr: "100exp(-0.02x)",
                domain: [0, 100],
                label: "blue",
                labelAt: 45,
                labelPosition: "ne",
                color: 4,
              },
              {
                expr: "100exp(-0.9x)",
                domain: [0, 100],
                label: "red",
                labelAt: 3,
                labelPosition: "ne",
                color: 3,
                dashed: true,
              },
            ],
          },
        ),
        "Photosynthesizers have adapted to the light they get. Red algae, for example, have pigments that absorb the blue and green light that reaches deeper water.",
      ],
      "Red light is gone within about a meter. Blue light goes deepest.",
    ),
  ],
  terms: {
    "Primary productivity":
      "The rate at which producers turn solar energy into organic compounds.",
    "Gross primary productivity": "The total rate of photosynthesis in an area.",
    "Net primary productivity":
      "The rate of energy storage by producers after their own respiration is subtracted.",
    Producer: "An organism that makes its own food, usually by photosynthesis.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the setup and the units",
      body: "On free-response questions, write the equation, put in the numbers with units, and then give the answer with units. A correct number with no work may not earn full credit.",
      transferQuestion:
        "An ecosystem has an NPP of 6,000 kcal/m²/yr, and its producers use 9,000 kcal/m²/yr in respiration. What is the GPP?",
      feedback: "GPP = NPP + R = 6,000 + 9,000 = 15,000 kcal/m²/yr.",
    },
  ],
  sourceIds: ["fiveable", "albert", "albert-productivity"],
});
