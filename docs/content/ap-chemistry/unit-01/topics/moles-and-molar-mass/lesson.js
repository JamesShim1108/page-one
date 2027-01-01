import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.1", {
  summary:
    "How the mole relates mass to number of particles, and how to convert among grams, moles, and particles.",
  minutes: 9,
  learningGoals: [
    "1.1.A Calculate quantities of a substance or its relative number of particles using dimensional analysis and the mole concept.",
  ],
  bigIdea:
    "Atoms are far too small to count one by one. A mole is a counting unit chosen so that you can count atoms with a balance.",
  context:
    "Almost every calculation in this course passes through moles. Learn this road map now, and later units get easier.",
  sections: [
    section(
      "counting-by-weighing",
      "Count by weighing.",
      [
        "A bank does not count a sack of pennies one at a time. It weighs the sack and divides by the mass of one penny. Chemists do the same with atoms.",
        "One mole is 6.022 × 10²³ particles. This is Avogadro’s number, and it is chosen so that two scales match. One atom of carbon has an average mass of 12.01 amu, and one mole of carbon atoms has a mass of 12.01 grams.",
        "The mass of one mole is the molar mass, in grams per mole. For a compound, add the molar masses of all its atoms. For water, H₂O, that is 2(1.008) + 16.00 = 18.02 g/mol.",
        [
          "Use the average",
          "Take molar masses from the periodic table. Chlorine is 35.45 g/mol, not 35, because a natural sample is a mixture of isotopes. Topic 1.2 explains why.",
        ],
      ],
      "Average atomic mass in amu and molar mass in grams per mole are the same number.",
    ),
    section(
      "road-map",
      "Moles are the bridge.",
      [
        table(
          "Three quantities and how to convert them",
          ["From", "To", "Do this"],
          [
            ["Grams", "Moles", "Divide by the molar mass: n = m/M"],
            ["Moles", "Grams", "Multiply by the molar mass"],
            ["Moles", "Particles", "Multiply by 6.022 × 10²³"],
            ["Particles", "Moles", "Divide by 6.022 × 10²³"],
          ],
        ),
        "There is no direct step from grams to particles. Always go through moles.",
        "How many water molecules are in 9.01 g of water? First, 9.01 g ÷ 18.02 g/mol = 0.500 mol. Then 0.500 mol × 6.022 × 10²³ per mole = 3.01 × 10²³ molecules.",
        order(
          "Grams of CO₂ to atoms of oxygen",
          "Put the steps in order.",
          [
            "Start with the mass of CO₂ in grams",
            "Divide by the molar mass, 44.01 g/mol, to get moles of CO₂",
            "Multiply by Avogadro’s number to get molecules of CO₂",
            "Multiply by 2, because each molecule has 2 oxygen atoms",
          ],
          "Write the units at each step. If they cancel, you are on the right road.",
        ),
      ],
      "Grams ↔ moles uses molar mass. Moles ↔ particles uses Avogadro’s number.",
    ),
    section(
      "check-the-size",
      "Check whether the answer makes sense.",
      [
        "Numbers of atoms are huge, and numbers of moles in a beaker are usually between 0.001 and 10. If you get 10⁻²⁰ atoms, you divided when you should have multiplied.",
        "For equal masses, the substance with the smaller molar mass has more moles. A gram of helium has more atoms than a gram of lead, because each helium atom is much lighter.",
        sort(
          "Which sample has more moles?",
          "Compare 10 g of each substance. No calculator needed.",
          ["The first", "The second"],
          [
            [
              "10 g of He or 10 g of Ne",
              0,
              "He has the smaller molar mass, 4 against 20 g/mol.",
            ],
            [
              "10 g of Au or 10 g of Al",
              1,
              "Al has the smaller molar mass, 27 against 197 g/mol.",
            ],
            [
              "10 g of H₂O or 10 g of CO₂",
              0,
              "Water is 18 g/mol, and carbon dioxide is 44 g/mol.",
            ],
            ["10 g of O₂ or 10 g of N₂", 1, "N₂ is 28 g/mol, and O₂ is 32 g/mol."],
          ],
        ),
      ],
      "At equal mass, lighter particles means more particles.",
    ),
  ],
  terms: {
    Mole: "An amount of substance containing 6.022 × 10²³ particles.",
    "Avogadro’s number": "The number of particles in one mole, 6.022 × 10²³.",
    "Molar mass": "The mass of one mole of a substance, in grams per mole.",
    "Atomic mass unit":
      "A unit for the mass of single atoms. One amu is close to the mass of one proton.",
    "Dimensional analysis":
      "Solving a problem by multiplying by conversion factors so that units cancel.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Moles run chemical reactions",
      body: "In Unit 4, a balanced equation gives ratios in moles and not in grams. The conversion you practiced here is the first and last step of those problems.",
      transferQuestion:
        "Which has more atoms: 1 mole of helium or 1 mole of methane, CH₄?",
      feedback:
        "Methane. One mole of each has the same number of particles, but each methane molecule has 5 atoms.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
