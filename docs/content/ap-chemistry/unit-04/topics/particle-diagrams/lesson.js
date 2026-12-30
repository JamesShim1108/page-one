import { image, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.3", {
  summary:
    "How to represent reactions with particulate diagrams, and how to interpret them.",
  minutes: 9,
  learningGoals: [
    "4.3.A Represent a given chemical reaction or physical process with a consistent particulate model.",
  ],
  bigIdea:
    "A balanced equation is a recipe. A particle diagram shows the kitchen: what was there, what was used, and what is left.",
  context:
    "The AP Exam often shows a box of particles and asks for the equation, or gives the equation and asks you to finish the drawing.",
  sections: [
    section(
      "reading-a-diagram",
      "Count molecules, and then count atoms.",
      [
        image(
          "reaction-box",
          "Two boxes. The Before box has four H₂ molecules and three O₂ molecules. The After box has four H₂O molecules and one O₂ molecule.",
          "Particles before and after 2H₂ + O₂ → 2H₂O, drawn by Page One.",
          [
            "Count the atoms of each element in the two boxes. Which molecule was left over, and why?",
            "There are 8 H atoms and 6 O atoms in each box. One O₂ molecule is left over. Four H₂ need only two O₂, and there were three.",
          ],
        ),
        "The diagram does not look like the equation 2H₂ + O₂ → 2H₂O, and it should not. The equation gives the ratio. The diagram shows one real mixture, with something left over.",
        [
          "What must be the same",
          "The number of atoms of each element is the same in both boxes. The number of molecules can change. Here there are 7 molecules before and 5 after.",
        ],
      ],
      "Atoms are conserved. Molecules are not.",
    ),
    section(
      "drawing-one",
      "Draw the “after” box.",
      [
        order(
          "3 N₂ and 6 H₂ react: N₂ + 3H₂ → 2NH₃",
          "Put the steps for drawing the final mixture in order.",
          [
            "Read the ratio: each N₂ needs 3 H₂",
            "Find how many times the reaction can happen: 6 H₂ ÷ 3 = 2 times",
            "Draw the product: 2 × 2 = 4 NH₃",
            "Draw what is left over: 3 − 2 = 1 N₂",
            "Check the atoms: 6 N and 12 H in each box",
          ],
          "The H₂ runs out first. The N₂ that is left over must be in the drawing.",
        ),
        sort(
          "Could this diagram be correct?",
          "The reaction is 2CO + O₂ → 2CO₂. The “before” box has 4 CO and 4 O₂.",
          ["Possible", "Not possible"],
          [
            [
              "After: 4 CO₂ and 2 O₂",
              0,
              "All the CO has reacted. There are 4 C and 12 O atoms, the same as before.",
            ],
            ["After: 4 CO₂ only", 1, "This has only 8 O atoms, but there were 12."],
            [
              "After: 2 CO₂, 2 CO, and 3 O₂",
              0,
              "The reaction is halfway. There are 4 C and 12 O atoms.",
            ],
            ["After: 6 CO₂", 1, "This has 6 C atoms, but there were only 4."],
          ],
        ),
        "In a drawing of a solution, show dissolved salts as separate ions. A solid is drawn as ions packed together at the bottom.",
      ],
      "Product, leftovers, and an atom count. A complete drawing has all three.",
    ),
  ],
  terms: {
    "Particulate model": "A drawing that shows matter as atoms, molecules, or ions.",
    "Conservation of mass":
      "In a reaction, atoms are rearranged but not made or destroyed, so the total mass stays the same.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Do not forget the leftovers",
      body: "Many students draw only the product. If one reactant is in excess, the final box must show it. Before you move on, count each kind of atom in both boxes.",
      transferQuestion:
        "A box has 5 H₂ and 3 Cl₂. The reaction is H₂ + Cl₂ → 2HCl. What should the final box contain?",
      feedback: "6 HCl and 2 H₂. The 3 Cl₂ use up 3 H₂, and 2 H₂ are left.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
