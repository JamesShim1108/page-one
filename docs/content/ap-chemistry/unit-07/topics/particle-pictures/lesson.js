import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("7.8", {
  summary: "How to represent equilibrium systems with particulate diagrams.",
  minutes: 5,
  learningGoals: [
    "7.8.A Represent a system undergoing a reversible reaction with a particulate model.",
  ],
  bigIdea:
    "At equilibrium, the box keeps the same number of each particle, although the particles keep changing.",
  context: "The exam likes to show equilibrium with circles in a box.",
  sections: [
    section(
      "count",
      "Count, and then divide",
      [
        table(
          "A ⇌ B, with 12 particles in a 1 L box",
          ["Time (s)", "A", "B", "Ratio B/A"],
          [
            ["0", "12", "0", "0"],
            ["10", "7", "5", "0.71"],
            ["20", "4", "8", "2.0"],
            ["30", "3", "9", "3.0"],
            ["40", "3", "9", "3.0"],
          ],
        ),
        "The counts stop changing at 30 s, so the system has reached equilibrium. The ratio of B to A is 3.0, and this is K.",
        order(
          "Find K from a box of particles",
          "Put the steps in order.",
          [
            "Find the first box after which the counts do not change.",
            "Count each kind of particle in it.",
            "Write the equilibrium expression.",
            "Put in the counts, with coefficients as powers.",
          ],
          "If each particle stands for the same concentration, the counts can take the place of concentrations when the powers cancel.",
        ),
      ],
      "Same counts, twice in a row: equilibrium.",
    ),
    section(
      "draw",
      "Draw it yourself",
      [
        "Atoms are conserved. If A₂ ⇌ 2 A starts with 6 A₂, there are 12 A atoms in every box. If 2 A₂ have split, the box holds 4 A₂ and 4 A.",
        sort(
          "A₂ ⇌ 2 A starts with 6 A₂. Which boxes are possible?",
          "Count the A atoms.",
          ["Possible", "Not possible"],
          [
            ["5 A₂ and 2 A", 0, "10 + 2 = 12 atoms."],
            ["3 A₂ and 3 A", 1, "6 + 3 = 9 atoms."],
            ["2 A₂ and 8 A", 0, "4 + 8 = 12 atoms."],
            ["6 A₂ and 2 A", 1, "12 + 2 = 14 atoms."],
          ],
        ),
        "For a large K, draw mostly products. For a small K, draw mostly reactants. But always leave at least one of each, because no reversible reaction goes all the way.",
      ],
      "Atoms in = atoms out.",
    ),
  ],
  terms: {
    "Particulate model": "A drawing that uses circles or symbols for particles.",
    "Conservation of atoms":
      "The rule that a reaction rearranges atoms but does not make or destroy them.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Not yet, or already?",
      body: "Two boxes show the same reaction. In the first, Q = 1. In the second, Q = 4. K is 4.",
      transferQuestion: "Which box is at equilibrium, and what happens in the other one?",
      feedback:
        "The second box, because Q = K. In the first, Q < K, so there is a net reaction toward the products until Q = 4.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
