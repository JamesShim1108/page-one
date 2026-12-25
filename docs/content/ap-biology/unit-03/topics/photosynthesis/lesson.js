import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.4", {
  summary:
    "Light goes in one side, sugar comes out the other, and two small molecules carry the energy between.",
  minutes: 9,
  learningGoals: [
    "3.4.A Describe the photosynthetic processes and structural features of the chloroplast that allow organisms to capture and store energy.",
    "3.4.B Explain how cells capture energy from light and transfer it to biological molecules for storage and use.",
  ],
  bigIdea:
    "The light reactions turn light into ATP and NADPH. The Calvin cycle spends them to build sugar.",
  context:
    "You do not have to memorize the steps of the Calvin cycle or the full names of the carriers. You do have to know what goes in, what comes out, and where.",
  sections: [
    section(
      "two-parts",
      "Two parts, two places.",
      [
        image(
          "photosynthesis-map",
          "A chloroplast with a stack of thylakoids on the left and the Calvin cycle in the stroma on the right. Light and water go into the thylakoids, and oxygen comes out. ATP and NADPH go from the thylakoids to the Calvin cycle, and ADP and NADP plus come back. Carbon dioxide goes into the Calvin cycle, and sugar comes out.",
          "Light reactions on the left, and the Calvin cycle on the right.",
          [
            "If the supply of carbon dioxide runs out, what happens to the light reactions?",
            "They slow down too. The Calvin cycle stops using ATP and NADPH, so there is no ADP and NADP⁺ coming back for the light reactions to refill.",
          ],
        ),
        table(
          "What goes in, and what comes out",
          ["Part", "Where", "In → out"],
          [
            [
              "Light reactions",
              "Thylakoid membranes",
              "Light and water → oxygen, ATP, and NADPH",
            ],
            [
              "Calvin cycle",
              "Stroma, the fluid around them",
              "CO₂, ATP, and NADPH → sugar",
            ],
          ],
        ),
        [
          "Oxygen comes from water",
          "The oxygen gas that a plant gives off comes from splitting water and not from carbon dioxide. The carbon in the sugar comes from carbon dioxide.",
        ],
      ],
      "Thylakoid: catch the light. Stroma: build the sugar.",
    ),
    section(
      "light",
      "Inside the thylakoid.",
      [
        "Chlorophyll and other pigments are held in two groups of proteins, called photosystems II and I. When light strikes them, electrons gain energy and are passed down a chain of proteins. Water is split to replace the electrons, which is where the oxygen comes from.",
        order(
          "Follow the energy",
          "Put the steps in order.",
          [
            "Light gives energy to electrons in chlorophyll",
            "The electrons move along a chain of proteins in the membrane",
            "Their energy pumps protons (H⁺) into the thylakoid",
            "Protons flow back out through ATP synthase",
            "ATP synthase uses the flow to make ATP",
          ],
          "At the end of the chain, the electrons are given to NADP⁺ to make NADPH.",
        ),
        "The protons are like water behind a dam. They are crowded inside the thylakoid and can leave only through ATP synthase, which turns as they pass.",
      ],
      "Light → electrons → proton gradient → ATP.",
    ),
    section(
      "calvin",
      "The Calvin cycle needs the day’s work.",
      [
        "In the stroma, enzymes add carbon dioxide to molecules that are already there. They use energy from ATP and electrons from NADPH to build carbohydrate.",
        "This part does not use light directly, and so some books call it the “dark reactions.” The name misleads people. Without light, ATP and NADPH soon run out, and the cycle stops.",
        sort(
          "Light reactions or Calvin cycle?",
          "Choose where each thing happens.",
          ["Light reactions", "Calvin cycle"],
          [
            ["Water is split.", 0, "This replaces the electrons that chlorophyll lost."],
            ["Carbon dioxide is used.", 1, "Its carbon ends up in sugar."],
            ["Oxygen is released.", 0, "It comes from water."],
            ["ATP is used up.", 1, "It pays for building sugar."],
            ["NADPH is made.", 0, "It carries electrons to the Calvin cycle."],
          ],
        ),
      ],
      "No light, no ATP or NADPH, no sugar.",
    ),
    section(
      "history",
      "It began with bacteria.",
      [
        "Photosynthesis first arose in prokaryotes, long before there were plants. The kind that cyanobacteria carry out released oxygen into an atmosphere that had almost none. This made it possible for organisms that use oxygen to spread.",
        "Chloroplasts are the descendants of such bacteria, as you saw in Topic 2.10.",
      ],
      "Bacteria filled the air with oxygen.",
    ),
  ],
  terms: {
    "Light reactions":
      "The part of photosynthesis that uses light to make ATP and NADPH and releases oxygen.",
    "Calvin cycle":
      "The part of photosynthesis that uses ATP and NADPH to build carbohydrate from carbon dioxide.",
    Thylakoid: "A flat sac in a chloroplast. Its membrane holds the photosystems.",
    Stroma: "The fluid in a chloroplast, outside the thylakoids.",
    Photosystem: "A group of proteins and pigments that captures light energy.",
    NADPH:
      "A molecule that carries electrons from the light reactions to the Calvin cycle.",
    "ATP synthase": "An enzyme in a membrane that makes ATP as protons flow through it.",
    "Proton gradient": "A difference in the concentration of H⁺ across a membrane.",
  },
  connections: [
    {
      type: "History",
      title: "Where does a tree get its wood?",
      body: "In the 1600s, Jan van Helmont planted a small willow in a pot of soil that he had weighed. After five years, the tree had gained about 160 pounds, and the soil had lost only 2 ounces. He decided that the tree was made of water.",
      transferQuestion: "What did he miss?",
      feedback:
        "He missed the air. Most of the dry mass of wood is carbon and oxygen from carbon dioxide, which the leaves take in as a gas. Water supplies the hydrogen, and soil supplies only small amounts of minerals.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
