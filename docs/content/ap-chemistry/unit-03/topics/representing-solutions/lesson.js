import { image, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("3.8", {
  summary:
    "How to represent the concentration, ions, and interactions of a solution in a particulate diagram.",
  minutes: 7,
  learningGoals: [
    "3.8.A Using particulate models for mixtures, represent interactions between components and the concentrations of components.",
  ],
  bigIdea:
    "A good particle drawing answers two questions: how many of each particle are there, and how do they face each other?",
  context:
    "Free-response questions often give you an empty box and ask for a drawing. This topic is about what graders look for.",
  sections: [
    section(
      "show-the-ions",
      "Ions, whole molecules, and counting.",
      [
        "When a soluble ionic compound dissolves, its ions separate and spread out. Draw them apart, with charges, and in the ratio of the formula. For MgCl₂, draw two Cl⁻ for each Mg²⁺.",
        "Sugar and alcohol dissolve as whole molecules. Draw each one in one piece.",
        "To compare concentrations, count the solute particles in boxes of the same size. Twice as many particles in the same volume means twice the concentration.",
        sort(
          "What should the drawing show?",
          "Each substance is dissolved in water.",
          ["Separate ions", "Whole molecules"],
          [
            ["KBr", 0, "Draw K⁺ and Br⁻ apart from each other."],
            [
              "Glucose, C₆H₁₂O₆",
              1,
              "Its atoms are joined by covalent bonds, which do not break.",
            ],
            [
              "Na₂SO₄",
              0,
              "Draw two Na⁺ for each SO₄²⁻. The sulfate ion stays in one piece.",
            ],
            [
              "Ethanol, C₂H₅OH",
              1,
              "The OH is part of a molecule. It is not a hydroxide ion.",
            ],
          ],
        ),
        [
          "Polyatomic ions stay together",
          "In a solution of Na₂SO₄, the sulfate ion does not break into sulfur and oxygen.",
        ],
      ],
      "Ionic: separate, charged, and in the right ratio. Molecular: whole.",
    ),
    section(
      "face-the-right-way",
      "Water turns to face an ion.",
      [
        image(
          "hydration",
          "Two drawings. On the left, a positive sodium ion is surrounded by four water molecules whose oxygen atoms point at the ion. On the right, a larger negative chloride ion is surrounded by four water molecules, each with a hydrogen atom pointing at the ion.",
          "Water molecules around two ions, drawn by Page One.",
          [
            "Which end of a water molecule faces each ion, and why?",
            "The oxygen end is partly negative, so it faces Na⁺. The hydrogen ends are partly positive, so they face Cl⁻.",
          ],
        ),
        "The attraction between an ion and water is an ion-dipole force. Several water molecules surround each ion. Together these attractions can be strong enough to pull ions out of a crystal.",
        "A smaller ion lets water come closer, and a larger charge pulls harder. So Mg²⁺ attracts water more strongly than Na⁺ does.",
      ],
      "Oxygen faces cations. Hydrogen faces anions.",
    ),
  ],
  terms: {
    "Particulate model": "A drawing that shows a substance as its particles.",
    Hydration: "The surrounding of an ion or molecule by water molecules.",
    Dissociation: "The separation of an ionic compound into its ions in a solution.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Four checks for a solution drawing",
      body: "Check that the ions are apart, that each has its charge, that the ratio is right, and that the water faces the right way. A missing charge can cost the point.",
      transferQuestion:
        "What is wrong with a drawing of dissolved CaCl₂ that shows three separate CaCl₂ units?",
      feedback:
        "The compound separates into ions. The drawing should show three Ca²⁺ ions and six Cl⁻ ions, all apart from each other.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
