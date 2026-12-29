import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("2.4", {
  summary:
    "Oxygen strolls through. Sodium cannot, though it is smaller than sugar. Here is why.",
  minutes: 6,
  learningGoals: [
    "2.4.A Explain how the structure of biological membranes influences selective permeability.",
    "2.4.B Describe the role of the cell wall in maintaining cell structure and function.",
  ],
  bigIdea:
    "The middle of a membrane is oil. To cross it alone, a molecule has to get along with oil.",
  context:
    "This topic uses what you know from 2.3 and sets up everything about transport.",
  sections: [
    section(
      "who-crosses",
      "Who gets through?",
      [
        "A membrane is selectively permeable: some things cross, and others do not. Two questions decide. Is it charged or polar? Is it large?",
        table(
          "Crossing the bilayer without help",
          ["Kind of molecule", "Examples", "Crosses?"],
          [
            ["Small and nonpolar", "O₂, CO₂, N₂", "Easily"],
            ["Small, polar, and uncharged", "Water, ammonia", "A little"],
            ["Large and polar", "Glucose", "Hardly at all"],
            ["Charged (ions)", "Na⁺, K⁺, Cl⁻", "Almost never"],
          ],
        ),
        sort(
          "Can it cross alone?",
          "Choose the best answer.",
          ["Easily", "Needs a protein"],
          [
            ["Oxygen", 0, "It is small and nonpolar."],
            ["A potassium ion", 1, "It is charged."],
            ["Glucose", 1, "It is large and polar."],
            ["Carbon dioxide", 0, "It is small and nonpolar."],
            ["An amino acid with a charge", 1, "It is charged and not very small."],
          ],
        ),
        [
          "Charge beats size",
          "A sodium ion is much smaller than a molecule of oxygen gas and still cannot cross. Water clings to its charge, and the oily middle has nothing to offer in exchange.",
        ],
      ],
      "Small and nonpolar: yes. Charged: no.",
    ),
    section(
      "why",
      "Give the reason.",
      [
        "On the exam, “it is selectively permeable” names the idea and explains nothing. Say what the inside of the membrane is like, what the molecule is like, and what follows.",
        "“The interior of the membrane is hydrophobic. A chloride ion is charged, so it is attracted to water and not to the tails. It cannot pass through the bilayer and needs a channel protein.”",
      ],
      "Membrane, molecule, result.",
    ),
    section(
      "walls",
      "Walls are a different thing.",
      [
        "Plants, fungi, bacteria, and archaea have a cell wall outside the membrane. The wall gives shape and support. It is full of gaps, so most small molecules pass through it. The membrane does the choosing.",
        "The wall also saves lives. When water rushes into an animal cell, the cell can burst. In a plant cell, the wall pushes back, so the cell becomes firm.",
        table(
          "Wall and membrane",
          ["Feature", "Cell wall", "Plasma membrane"],
          [
            ["Found in", "Plants, fungi, bacteria, archaea", "All cells"],
            [
              "Main job",
              "Support and protection from bursting",
              "Control what enters and leaves",
            ],
            [
              "Made of",
              "Cellulose in plants, chitin in fungi",
              "Phospholipids and proteins",
            ],
          ],
        ),
      ],
      "The wall supports. The membrane selects.",
    ),
  ],
  terms: {
    "Selective permeability":
      "The quality of a membrane that lets some substances cross more easily than others.",
    Nonpolar:
      "Having an even spread of charge, so that a molecule is not attracted to water.",
    "Cell wall":
      "A strong layer outside the membrane of plants, fungi, bacteria, and archaea.",
    "Osmotic lysis": "The bursting of a cell that has taken in too much water.",
  },
  connections: [
    {
      type: "Medicine",
      title: "A drug that kills bacteria and not you",
      body: "Penicillin keeps bacteria from building their cell walls. A growing bacterium with a weak wall takes in water and bursts.",
      transferQuestion: "Why does penicillin not make your own cells burst?",
      feedback:
        "Human cells have no cell wall, so there is nothing for the drug to block. Your body keeps the fluid around your cells balanced, so they do not depend on a wall.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2"],
});
