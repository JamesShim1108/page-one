import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary: "How the sun moves water among the ocean, air, land, and living things.",
  minutes: 7,
  learningGoals: [
    "ERT-1.G Explain the steps and reservoir interactions in the hydrologic cycle.",
  ],
  bigIdea:
    "The sun lifts water, and gravity brings it back. Everything in between decides how much is available to living things.",
  context:
    "This is the last of the four cycles, and the only one in which matter mostly changes state and not chemical form.",
  sections: [
    section(
      "reservoirs",
      "Most water is not water you can drink.",
      [
        table(
          "Where Earth’s water is",
          ["Reservoir", "Share of all water", "Notes"],
          [
            ["Oceans", "About 97%", "Salt water"],
            ["Ice caps and glaciers", "About 2%", "Most of the fresh water, but frozen"],
            ["Groundwater", "Less than 1%", "The largest source of liquid fresh water"],
            [
              "Lakes, rivers, soil, and air",
              "Far less than 1%",
              "The part that is easiest to use",
            ],
          ],
        ),
        "Only a tiny share is fresh, liquid, and easy to reach. That is why a planet covered with water can still have shortages.",
      ],
      "Oceans hold most water. Ice holds most fresh water. Groundwater is the largest liquid source of it.",
    ),
    section(
      "processes",
      "Sunlight and gravity do the work.",
      [
        "Solar energy evaporates water from oceans, lakes, and soil. Plants add water vapor by transpiration, which is evaporation from their leaves. The two together are called evapotranspiration.",
        "As air rises and cools, vapor condenses into clouds. Gravity returns the water as precipitation. On land it either runs off the surface or soaks in, which is infiltration, and may become groundwater.",
        order(
          "One trip through the cycle",
          "Start in the ocean.",
          [
            "The sun evaporates water from the ocean",
            "The vapor rises, cools, and condenses into clouds",
            "Rain falls on a forest",
            "Water soaks into the soil and becomes groundwater",
            "Groundwater seeps into a river",
            "The river carries the water back to the ocean",
          ],
          "Water can take shortcuts. For example, a tree may take it up and return it to the air by transpiration.",
        ),
        sort(
          "Name the process",
          "Match each event.",
          ["Transpiration", "Condensation", "Infiltration", "Runoff"],
          [
            [
              "Water vapor leaves the openings in oak leaves.",
              0,
              "Water evaporates from plants.",
            ],
            ["Rain soaks through sandy soil.", 2, "Water enters the ground."],
            ["Fog forms on a cool morning.", 1, "Vapor changes into liquid droplets."],
            [
              "Rain flows across a parking lot into a drain.",
              3,
              "Water moves over a surface.",
            ],
          ],
        ),
      ],
      "Evaporation and transpiration send water up. Precipitation, runoff, and infiltration bring it down and through.",
    ),
    section(
      "land-use",
      "What covers the land matters.",
      [
        "Forest soil acts like a sponge. Pavement does not. When a city replaces a forest, less water infiltrates and more runs off, so floods become more likely and groundwater is refilled more slowly.",
        "Clearing a large forest also reduces transpiration, which can make the local climate drier.",
        [
          "Write the full chain",
          "“Pavement causes floods” is only a start. Add the links: pavement blocks infiltration, so more rain becomes runoff, and streams rise faster.",
        ],
      ],
      "Less vegetation and more pavement mean less infiltration and more runoff.",
    ),
  ],
  terms: {
    Evaporation: "The change of liquid water into vapor.",
    Transpiration: "The release of water vapor from plants, mostly through their leaves.",
    Condensation: "The change of water vapor into liquid.",
    Infiltration: "The movement of water from the surface into the soil.",
    Groundwater: "Water stored underground in soil and rock.",
    Evapotranspiration: "Evaporation and transpiration together.",
  },
  connections: [
    {
      type: "Link",
      title: "Water carries the other cycles",
      body: "Rain weathers rock and releases phosphorus. Runoff carries nitrate to the sea. The ocean takes up CO₂. Many exam questions combine two cycles in this way.",
      transferQuestion:
        "Why does the energy source for the water cycle matter for climate change?",
      feedback:
        "The sun’s heat drives evaporation. A warmer planet has more evaporation, which can bring heavier rain in some places and drier soil in others.",
    },
  ],
  sourceIds: ["fiveable", "albert"],
});
