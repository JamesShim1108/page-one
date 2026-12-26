import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.16", {
  summary:
    "More than half of the seafood that people eat is now raised on farms and not caught in the wild.",
  minutes: 5,
  learningGoals: ["STB-1.F Describe the benefits and drawbacks of aquaculture."],
  bigIdea:
    "Fish farms make a great deal of food in a small space, and crowding is the source of most of their problems.",
  context:
    "Think of a fish farm as a CAFO in water. The benefits and the harms are much alike.",
  sections: [
    section(
      "good",
      "Why it has grown so fast",
      [
        "Aquaculture is the farming of fish, shellfish, and seaweed in ponds, tanks, or net pens. It is highly efficient, needs only small areas of water, and uses little fuel, because boats do not have to search the sea.",
        "Fish are also good at turning food into meat. They are cold-blooded and float, so they spend little energy on heat or on standing up.",
      ],
      "Small space, little fuel, a lot of protein.",
    ),
    section(
      "bad",
      "What crowding does",
      [
        table(
          "From crowded pens to wild waters",
          ["Problem", "How it happens"],
          [
            ["Dirty water", "waste and uneaten food add nutrients"],
            ["Disease", "it spreads quickly in crowds and can reach wild fish"],
            ["Escapes", "farmed fish compete or breed with wild ones"],
            [
              "Wild fish as feed",
              "salmon and shrimp are often fed smaller fish from the sea",
            ],
          ],
        ),
        sort(
          "Benefit or drawback?",
          "Sort each statement about a salmon farm.",
          ["Benefit", "Drawback"],
          [
            [
              "Sea lice spread from the pens to wild salmon.",
              1,
              "Parasites multiply where fish are crowded.",
            ],
            [
              "The farm produces food on one hectare of water.",
              0,
              "It needs little space.",
            ],
            [
              "Fish waste feeds algae near the pens.",
              1,
              "Extra nutrients can cause blooms.",
            ],
            [
              "Boats burn less fuel for each ton of fish.",
              0,
              "No one has to search for the catch.",
            ],
          ],
        ),
        [
          "It does not end overfishing by itself",
          "If a farm feeds its fish on wild fish, it still takes from the sea. Farms that raise plant eaters, such as carp or tilapia, or filter feeders, such as oysters, avoid most of this problem.",
        ],
      ],
      "Waste, disease, and escapes all grow with density.",
    ),
  ],
  terms: {
    Aquaculture: "The farming of fish, shellfish, or plants in water.",
    "Net pen": "A cage of netting in the sea or a lake where fish are raised.",
    "Stocking density": "The number of animals kept in a given space.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "An unintended consequence",
      body: "To protect wild salmon, a country encourages salmon farms along its coast.",
      transferQuestion: "Explain how this could harm the wild salmon.",
      feedback:
        "Disease and parasites spread easily in crowded pens and can pass to wild salmon that swim by. Farmed fish can also escape and breed with wild ones, which could weaken traits that help the wild fish to survive. Either chain would earn the point.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "fao-fish"],
});
