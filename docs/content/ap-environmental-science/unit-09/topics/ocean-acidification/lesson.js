import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.7", {
  summary:
    "About a quarter of the carbon dioxide that we release ends up in the sea. There, it becomes an acid.",
  minutes: 6,
  learningGoals: ["STB-4.H Explain the causes and effects of ocean acidification."],
  bigIdea:
    "Carbon dioxide and seawater make carbonic acid. The acid lowers the pH and takes away the carbonate that shells are made of.",
  context:
    "The course description says that this can be shown with chemical equations, so learn the first one by heart.",
  sections: [
    section(
      "chemistry",
      "The chemistry, step by step",
      [
        order(
          "From tailpipe to shell",
          "Put the steps in order.",
          [
            "People burn fossil fuels and release CO₂.",
            "The ocean absorbs part of the CO₂.",
            "CO₂ + H₂O → H₂CO₃ (carbonic acid)",
            "The acid releases hydrogen ions, H⁺, and the pH falls.",
            "The hydrogen ions join with carbonate, CO₃²⁻.",
            "Less carbonate is left for shells of calcium carbonate, CaCO₃.",
          ],
          "Two things happen: the water becomes more acidic, and the building material runs short.",
        ),
        "The average pH of the surface ocean has fallen from about 8.2 to 8.1 since the 1800s. That sounds small. But the scale uses factors of 10, so it means about 26 percent more hydrogen ions.",
        [
          "Is the ocean an acid now?",
          "No. A pH above 7 is basic, and the ocean is still at about 8.1. “Acidification” means that it is moving toward acid.",
        ],
      ],
      "CO₂ + H₂O → H₂CO₃ → H⁺, and less carbonate.",
    ),
    section(
      "effects",
      "Who is harmed",
      [
        "Corals, clams, oysters, and some plankton build shells or skeletons of calcium carbonate. With less carbonate, they grow slowly, and their shells are thin. In very acidic water, shells begin to dissolve. Many fish feed on this plankton, so the harm moves up the food web.",
        sort(
          "Warming or acidification?",
          "Which one is the main cause of each effect?",
          ["Ocean warming", "Ocean acidification"],
          [
            [
              "Corals lose their algae and turn white.",
              0,
              "Bleaching is caused by heat.",
            ],
            [
              "Young oysters cannot form their first shells.",
              1,
              "There is too little carbonate.",
            ],
            [
              "Tiny sea snails have pitted, thin shells.",
              1,
              "The shell dissolves in water with a lower pH.",
            ],
            ["Fish move 200 km toward the pole.", 0, "They follow the cooler water."],
          ],
        ),
      ],
      "Shell builders first, and then those that eat them.",
    ),
    section(
      "human",
      "Causes and cures",
      [
        "Three human activities matter most: burning fossil fuels, driving, and clearing forests, which would have taken up carbon dioxide. The only lasting cure is to release less.",
      ],
      "Cut CO₂. Nothing else deals with the cause.",
    ),
  ],
  terms: {
    "Ocean acidification":
      "The fall in the pH of the ocean as it takes in carbon dioxide.",
    "Carbonic acid":
      "The acid, H₂CO₃, that forms when carbon dioxide dissolves in water.",
    "Calcium carbonate":
      "The substance, CaCO₃, that shells and coral skeletons are made of.",
    "Carbonate ion": "The ion, CO₃²⁻, that sea creatures use to build shells.",
  },
  connections: [
    {
      type: "Course link",
      title: "Acid rain and acid sea",
      body: "Both problems involve acids that come from burning fuel.",
      transferQuestion: "Name the gas and the acid in each case.",
      feedback:
        "Acid rain comes from sulfur dioxide and nitrogen oxides, which form sulfuric and nitric acid. Ocean acidification comes from carbon dioxide, which forms carbonic acid. A scrubber would help with the first and not with the second.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
