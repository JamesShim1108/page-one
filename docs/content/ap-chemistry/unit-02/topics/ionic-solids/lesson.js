import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("2.3", {
  summary:
    "How ions pack into a solid, and how that structure explains the properties of salts.",
  minutes: 9,
  learningGoals: [
    "2.3.A Represent an ionic solid with a particulate model that is consistent with Coulomb’s law and the properties of the constituent ions.",
  ],
  bigIdea:
    "An ionic solid is a repeating pattern of cations and anions, arranged so that opposite charges are close and like charges are apart.",
  context:
    "You know how strongly two ions attract. A crystal has an enormous number of ions, all attracting and repelling at once.",
  sections: [
    section(
      "the-lattice",
      "Opposites next to each other, in all directions.",
      [
        image(
          "solids",
          "Four panels. A: large negative and small positive ions alternate in a grid. B: a grid of positive ions with small electrons scattered between them. C: a grid of atoms with much smaller atoms in some of the gaps. D: a grid in which some atoms are replaced by atoms of another color and the same size.",
          "Panel A is an ionic solid. Panels B to D belong to the next topic. Drawn by Page One.",
          [
            "Look at panel A. What are the nearest neighbors of each positive ion?",
            "Negative ions. The pattern keeps opposite charges close and like charges farther apart.",
          ],
        ),
        "The ions form a periodic three-dimensional array called a crystal lattice. There are no separate molecules of NaCl. The formula gives only the ratio of ions, 1 to 1.",
        table(
          "Checklist for drawing a particulate model",
          ["Feature", "What to show"],
          [
            ["Pattern", "Cations and anions alternate"],
            ["Ratio", "Matches the formula: MgCl₂ has two Cl⁻ for each Mg²⁺"],
            ["Size", "Matches the ions: Cl⁻ is larger than Na⁺"],
            ["Labels", "Charges on the ions, or a key"],
          ],
        ),
        [
          "Exam scope",
          "You do not have to know the names of particular crystal structures.",
        ],
      ],
      "Alternate the charges, match the ratio, and draw the sizes correctly.",
    ),
    section(
      "properties",
      "Structure explains properties.",
      [
        "Lattice energy measures how strongly the ions in a solid are held together. It follows Coulomb’s law: higher charges and smaller ions give a larger lattice energy, and usually a higher melting point.",
        table(
          "Charge and size at work",
          ["Compound", "Charges", "Melting point (°C)"],
          [
            ["NaF", "1+ and 1−", "993"],
            ["NaCl", "1+ and 1−", "801"],
            ["KCl", "1+ and 1−", "770"],
            ["MgO", "2+ and 2−", "about 2,850"],
          ],
        ),
        "Ionic solids are brittle. A push can slide one layer over by one ion. Then like charges line up and repel, and the crystal splits.",
        "They do not conduct electricity as solids, because the ions cannot move. When the solid melts or dissolves, the ions are free to move and carry charge.",
        order(
          "Why a salt crystal cracks",
          "Put the steps in order.",
          [
            "Opposite charges are next to each other in the crystal",
            "A force pushes one layer sideways",
            "Ions with the same charge come next to each other",
            "The like charges repel",
            "The crystal splits along the layer",
          ],
          "Metals do not split in this way, because their electrons keep attracting the ions wherever they move.",
        ),
      ],
      "Hard, brittle, high melting, and conducting only when the ions can move.",
    ),
  ],
  terms: {
    "Crystal lattice":
      "The repeating three-dimensional arrangement of particles in a solid.",
    "Lattice energy":
      "A measure of how strongly the ions in an ionic solid are held together.",
    "Particulate model": "A drawing that shows the individual particles of a substance.",
    Brittle: "Likely to break and not to bend when a force is applied.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Charge before size",
      body: "MgO melts far above NaF, although the ions are of similar size, because the product of the charges is four times as large. Compare charges first. Use size only when the charges are the same.",
      transferQuestion: "Which has the greater lattice energy, CaO or KCl? Explain.",
      feedback:
        "CaO. Its ions have charges of 2+ and 2−, and those of KCl have 1+ and 1−. Ca²⁺ and O²⁻ are also smaller than K⁺ and Cl⁻.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
