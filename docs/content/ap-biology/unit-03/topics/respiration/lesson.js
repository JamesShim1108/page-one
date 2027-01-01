import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.5", {
  summary:
    "How glycolysis, the Krebs cycle, and the electron transport chain release energy from glucose to form ATP.",
  minutes: 9,
  learningGoals: [
    "3.5.A Describe the processes and structural features of mitochondria that allow organisms to use energy stored in biological macromolecules.",
    "3.5.B Explain how cells obtain energy from biological macromolecules in order to power cellular functions.",
  ],
  bigIdea:
    "Most of the ATP is not made when sugar is broken. It is made afterward, when the electrons from the sugar fall down a chain to oxygen.",
  context:
    "This is the most-missed topic in the unit, at about 38 percent. Learn the map first: where, what goes in, and what comes out.",
  sections: [
    section(
      "map",
      "Three stages.",
      [
        image(
          "respiration-map",
          "A cell with a mitochondrion. In the cytosol, glycolysis splits glucose into pyruvate and makes a little ATP and NADH. Pyruvate enters the mitochondrion. In the matrix, the Krebs cycle releases carbon dioxide and makes NADH, FADH2, and a little ATP. On the inner membrane, the electron transport chain uses oxygen, makes water, and makes most of the ATP.",
          "One glucose, three stages, and most of the ATP at the end.",
          [
            "Which gas do you breathe out, and at which stage was it made?",
            "Carbon dioxide. It is released in the matrix, as pyruvate is broken down before and during the Krebs cycle. The oxygen that you breathe in is used later, at the end of the chain.",
          ],
        ),
        table(
          "The map in words",
          ["Stage", "Where", "What comes out"],
          [
            ["Glycolysis", "Cytosol", "Pyruvate, 2 ATP (net), NADH"],
            ["Krebs cycle", "Mitochondrial matrix", "CO₂, NADH, FADH₂, a little ATP"],
            ["Electron transport chain", "Inner membrane", "Water, and most of the ATP"],
          ],
        ),
      ],
      "Cytosol, matrix, inner membrane.",
    ),
    section(
      "chain",
      "The electron transport chain.",
      [
        "NADH and FADH₂ carry electrons to the inner membrane. The electrons pass from one protein to the next and lose energy as they go. The proteins use this energy to pump protons out of the matrix.",
        order(
          "From NADH to ATP",
          "Put the steps in order.",
          [
            "NADH gives its electrons to the chain",
            "The electrons move along, and their energy pumps protons out of the matrix",
            "At the end, oxygen takes the electrons, and water forms",
            "Protons flow back into the matrix through ATP synthase",
            "ATP is made from ADP and phosphate",
          ],
          "The pumping and the flow go on together all the time. The order shows how each step depends on the one before.",
        ),
        [
          "What oxygen is for",
          "Oxygen takes the used electrons away. Without it, the chain backs up, NADH cannot unload, and pumping stops. The oxygen becomes water and not carbon dioxide.",
        ],
        "The folds of the inner membrane give more room for these proteins. Some animals let protons leak back without making ATP. The energy becomes heat, which keeps hibernating animals and babies warm.",
      ],
      "Electrons down the chain, protons out, protons back, ATP.",
    ),
    section(
      "fermentation",
      "When there is no oxygen.",
      [
        "Glycolysis needs NAD⁺. When there is no oxygen, NADH cannot unload at the chain, and NAD⁺ runs out. Fermentation solves this. It gives the electrons to pyruvate, and NAD⁺ is free again. Then glycolysis can go on and make its 2 ATP.",
        table(
          "Two kinds of fermentation",
          ["Kind", "Who does it", "Product"],
          [
            ["Lactic acid", "Your muscles, and bacteria in yogurt", "Lactic acid"],
            ["Alcohol", "Yeast", "Ethanol and CO₂"],
          ],
        ),
        sort(
          "Where does it happen?",
          "Choose the place in a eukaryotic cell.",
          ["Cytosol", "Matrix", "Inner membrane"],
          [
            ["Glucose is split into pyruvate.", 0, "This is glycolysis."],
            [
              "Carbon dioxide is released in the Krebs cycle.",
              1,
              "The cycle runs in the matrix.",
            ],
            [
              "Oxygen takes electrons and becomes water.",
              2,
              "This is the end of the chain.",
            ],
            ["Lactic acid is made.", 0, "Fermentation stays with glycolysis."],
          ],
        ),
        [
          "Fermentation makes no ATP of its own",
          "Its use is to supply NAD⁺. The ATP comes from glycolysis.",
        ],
      ],
      "Fermentation gives back NAD⁺ so that glycolysis can go on.",
    ),
  ],
  terms: {
    "Cellular respiration": "The breaking down of food molecules to make ATP.",
    Glycolysis:
      "The splitting of glucose into pyruvate in the cytosol, with a gain of 2 ATP.",
    "Krebs cycle":
      "Reactions in the matrix that release carbon dioxide and load electrons onto carriers.",
    "Electron transport chain":
      "Proteins in a membrane that pass electrons along and use their energy to pump protons.",
    "Oxidative phosphorylation":
      "The making of ATP with energy from electrons that pass to oxygen.",
    NADH: "A molecule that carries electrons from food to the electron transport chain.",
    Fermentation:
      "A process that frees NAD⁺ without oxygen, so that glycolysis can go on.",
    "Mitochondrial matrix": "The space inside the inner membrane of a mitochondrion.",
  },
  connections: [
    {
      type: "Compare",
      title: "Two organelles, one trick",
      body: "Chloroplasts and mitochondria both send electrons down a chain, pile up protons on one side of a membrane, and let them flow back through ATP synthase.",
      transferQuestion:
        "Where do the protons pile up in each one, and where do the electrons begin and end?",
      feedback:
        "In a chloroplast, protons pile up inside the thylakoid. Electrons begin in water and end in NADPH. In a mitochondrion, protons pile up between the two membranes. Electrons begin in food and end in water. The shared trick is one more sign that both organelles came from bacteria.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
