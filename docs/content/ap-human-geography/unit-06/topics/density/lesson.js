import { lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("6.6", {
  summary:
    "One acre can hold 4 families or 200. What a city builds on it says a good deal about money, machines, and taste.",
  minutes: 5,
  learningGoals: [
    "IMP-6.A Explain how low-, medium-, and high-density housing characteristics represent different patterns of residential land use.",
  ],
  bigIdea:
    "Density usually falls with distance from the center, and it changes as cities age, invent, and rebuild.",
  context: "Bid-rent theory again, this time in the shape of homes.",
  sections: [
    section(
      "types",
      "Three densities",
      [
        table(
          "From the center outward",
          ["Density", "Homes", "Usually found"],
          [
            ["High", "apartment towers and blocks", "near the center and train stations"],
            [
              "Medium",
              "row houses, duplexes, small apartment buildings",
              "in the inner part of the city",
            ],
            ["Low", "single houses with yards", "in the suburbs"],
          ],
        ),
        "You can often tell the density of a zone from the number of cars per household. Where homes are close together, shops and buses are near, and people need fewer cars.",
      ],
      "High, medium, low, as you move out.",
    ),
    section(
      "culture",
      "What homes say",
      [
        "Buildings show what people value. In parts of North Africa, homes look plain from the street and open onto a private courtyard. In many American suburbs, a wide front lawn faces the street, and the family sits in the back. In Hong Kong, towers of 50 floors are normal, because land is scarce and trains are good.",
        "Rules matter as well. Many American cities allowed only single houses on most of their land for decades. Some have begun to allow two or four homes on a lot.",
      ],
      "Taste, land, and law.",
    ),
    section(
      "change",
      "How density changes",
      [
        "Technology changes what is possible. Before the elevator and the steel frame, few buildings had more than six floors. After them came the skyscraper.",
        "Neighborhoods also go through cycles. They are built, they age, they may decline, and they are used again.",
        order(
          "One block over a century",
          "Put the stages in order.",
          [
            "Factories and workers’ homes fill the block.",
            "The factories close, and people move away.",
            "Buildings stand empty, and some are torn down.",
            "Artists rent the old warehouses.",
            "Builders put apartments on the empty lots.",
          ],
          "The last step is infilling: new building on unused land inside the city.",
        ),
      ],
      "Build, decline, and build again.",
    ),
  ],
  terms: {
    "Residential density": "The number of homes or people on each unit of land.",
    Infilling: "New building on empty or little-used land inside a city.",
    Zoning: "Rules that say how each area of a city may be used.",
    "Cycle of development":
      "The stages of growth, decline, and rebuilding that a neighborhood passes through.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Predict the effect",
      body: "A city opens a new train line. A station stands in an area of single houses.",
      transferQuestion:
        "Predict how the density near the station will change, and explain why.",
      feedback:
        "It will probably rise. People will pay more to live near fast transit, so land will cost more, and builders will put up apartments to earn more from each lot. This will happen only if zoning allows it, which is a good point to add.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
