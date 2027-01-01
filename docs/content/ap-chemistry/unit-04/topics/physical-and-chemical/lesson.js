import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("4.4", {
  summary:
    "How bonds and intermolecular forces are affected in chemical and physical changes.",
  minutes: 8,
  learningGoals: [
    "4.4.A Explain the relationship between macroscopic characteristics and bond interactions for chemical and physical processes.",
  ],
  bigIdea:
    "In a chemical change, bonds break and form. In a physical change, only the forces between particles change.",
  context:
    "Topic 4.1 sorted changes by what you see. Now you can explain the same changes by what the particles do.",
  sections: [
    section(
      "bonds-or-forces",
      "Inside the molecule, or between molecules?",
      [
        "Boil water, and the molecules move apart. Hydrogen bonds between them are overcome, but every molecule is still H₂O. The O–H bonds inside are not touched.",
        "Pass a current through water, and hydrogen gas and oxygen gas form. Now the O–H bonds break, and new H–H and O=O bonds form.",
        table(
          "Two things that can happen to water",
          ["Feature", "Boiling", "Splitting with electricity"],
          [
            ["Equation", "H₂O(l) → H₂O(g)", "2H₂O(l) → 2H₂(g) + O₂(g)"],
            [
              "What is overcome",
              "Forces between molecules",
              "Covalent bonds inside molecules",
            ],
            ["Energy for 1 mol of water", "About 41 kJ", "About 286 kJ"],
            ["Kind of change", "Physical", "Chemical"],
          ],
        ),
        "The energies fit the story. Bonds are much stronger than the forces between molecules, so chemical changes usually involve more energy.",
        sort(
          "What is broken or overcome?",
          "Decide which interaction changes.",
          ["Chemical bonds", "Forces between particles"],
          [
            [
              "Candle wax melts.",
              1,
              "The molecules move past each other, but they stay whole.",
            ],
            ["Candle wax burns.", 0, "C–C and C–H bonds break, and CO₂ and H₂O form."],
            [
              "Alcohol evaporates from your skin.",
              1,
              "Molecules leave the liquid and are not changed.",
            ],
            [
              "Hydrogen peroxide breaks down into water and oxygen.",
              0,
              "O–O bonds break, and new substances form.",
            ],
          ],
        ),
      ],
      "Bonds broken or formed: chemical. Only forces between particles: physical.",
    ),
    section(
      "dissolving",
      "Dissolving a salt: a case for both sides.",
      [
        "When NaCl dissolves, ionic bonds between Na⁺ and Cl⁻ are broken. That sounds chemical. But no new substance forms, and you can get the salt back by letting the water evaporate. That sounds physical.",
        "The Course and Exam Description says that such cases can be argued either way. What counts on the exam is your reasoning, and not which side you choose.",
        table(
          "Two arguments about NaCl in water",
          ["Claim", "Reason"],
          [
            [
              "It is chemical",
              "Ionic bonds break, and new ion-dipole attractions with water form",
            ],
            [
              "It is physical",
              "The ions are the same before and after, and evaporation gives back the NaCl",
            ],
          ],
        ),
        [
          "Sugar is an easier case",
          "Sugar dissolves as whole molecules. Only the forces between molecules change, so this is a physical change.",
        ],
      ],
      "For a dissolving salt, choose a side and support it with bonds or with substances.",
    ),
  ],
  terms: {
    "Intermolecular force":
      "An attraction between molecules. It is weaker than a chemical bond.",
    "Chemical bond":
      "A strong attraction that holds atoms or ions together in a substance.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Boiling does not make hydrogen gas",
      body: "The bubbles in boiling water are water vapor. If boiling broke O–H bonds, a kettle would fill the kitchen with hydrogen and oxygen, which can explode.",
      transferQuestion:
        "I₂(s) turns into a purple gas when it is warmed. Which interactions are overcome, and are any I–I bonds broken?",
      feedback:
        "London dispersion forces between I₂ molecules are overcome. No I–I bonds break, because the gas is made of I₂ molecules.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
