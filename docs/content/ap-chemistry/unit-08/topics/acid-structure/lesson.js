import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.6", {
  summary:
    "Why does one hydrogen come off easily when another holds on? Look at what it leaves behind.",
  minutes: 7,
  learningGoals: [
    "8.6.A Explain the relationship between the strength of an acid or base and the structure of the molecule or ion.",
  ],
  bigIdea: "The more stable the conjugate base, the stronger the acid.",
  context:
    "Ka is a measured number. This topic explains it with structure, as you did in Unit 2.",
  sections: [
    section(
      "stable",
      "Look at the conjugate base",
      [
        "When HA gives up H⁺, it leaves a negative charge behind. If A⁻ can handle this charge well, the acid gives up its proton easily. Two things help: electronegative atoms that pull on the electrons, and resonance that spreads the charge over several atoms.",
        sort(
          "What makes this acid stronger?",
          "Compare the two in each pair.",
          ["Electronegative atoms", "More resonance", "A weaker, longer bond"],
          [
            [
              "CF₃COOH is stronger than CH₃COOH.",
              0,
              "Three F atoms pull electron density away and spread out the charge.",
            ],
            [
              "CH₃COOH is stronger than CH₃CH₂OH.",
              1,
              "The charge of CH₃COO⁻ is shared by two O atoms.",
            ],
            [
              "HI is stronger than HF.",
              2,
              "The H–I bond is long and weak, so it breaks easily.",
            ],
            [
              "HClO is stronger than HBrO.",
              0,
              "Cl is more electronegative than Br, so it pulls harder on the electrons of the O–H bond.",
            ],
          ],
        ),
      ],
      "A calm anion makes a strong acid.",
    ),
    section(
      "families",
      "Families to recognize",
      [
        table(
          "Common weak and strong partners",
          ["Group", "Example", "Strength"],
          [
            ["Carboxylic acids, –COOH", "CH₃COOH", "weak acids"],
            ["Oxyacids with more O atoms", "HClO₄, HNO₃", "often strong"],
            ["Group 1 and 2 hydroxides", "NaOH", "strong bases"],
            ["Ammonia and amines", "NH₃, CH₃NH₂", "weak bases"],
            ["Carboxylate ions", "CH₃COO⁻", "weak bases"],
          ],
        ),
        "In CH₃COOH, only the H on the oxygen is acidic. The three H atoms on carbon stay where they are, because C–H bonds are hardly polar.",
      ],
      "–COOH is a weak acid. –NH₂ is a weak base.",
    ),
    section(
      "opposites",
      "Strong acid, weak partner",
      [
        "The conjugate base of a strong acid is so weak that it does not react with water. That is why Cl⁻ and NO₃⁻ do not change the pH. The conjugate base of a weak acid, such as F⁻, does.",
        order(
          "Rank these from the strongest acid to the weakest",
          "Use the structures.",
          [
            "CCl₃COOH, with three Cl atoms near the –COOH",
            "CHCl₂COOH, with two Cl atoms",
            "CH₂ClCOOH, with one Cl atom",
            "CH₃COOH, with none",
          ],
          "Each Cl atom pulls electron density away and makes the conjugate base more stable.",
        ),
      ],
      "The stronger the acid, the weaker its conjugate base.",
    ),
  ],
  terms: {
    "Inductive effect":
      "The pull of an electronegative atom on electrons through the bonds of a molecule.",
    "Carboxylic acid": "A molecule with a –COOH group. It is a weak acid.",
    Oxyacid: "An acid in which the acidic H is bonded to O, such as HNO₃ or HClO.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Finish the chain of reasons",
      body: "“Because F is electronegative” is only the beginning of an answer.",
      transferQuestion: "Why is CH₂FCOOH a stronger acid than CH₃COOH?",
      feedback:
        "F is very electronegative and pulls electron density toward itself. This spreads out the negative charge on CH₂FCOO⁻ and makes it more stable. A more stable conjugate base means that H⁺ is given up more easily, so the acid is stronger.",
    },
  ],
  sourceIds: ["fiveable-8", "albert-8"],
});
