import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "The attractions between particles, where they come from, and how strong they are.",
  minutes: 12,
  learningGoals: [
    "3.1.A Explain the relationship between the chemical structures of molecules and the relative strength of their intermolecular forces.",
  ],
  bigIdea:
    "Bonds hold a molecule together. Weaker attractions between molecules decide whether the substance is a gas, a liquid, or a solid.",
  context:
    "Topic 2.7 showed how a molecule’s shape makes it polar or nonpolar. Now you will use shape and polarity to explain how molecules attract each other.",
  sections: [
    section(
      "dispersion",
      "Every molecule has London dispersion forces.",
      [
        "Electrons are always moving. For an instant, one side of a molecule may have more of them, which makes a temporary dipole. This pushes and pulls the electrons in a neighbor, so the two molecules attract each other. These are London dispersion forces.",
        "They are stronger when the electron cloud is more polarizable, which means easier to distort. A larger cloud with more electrons is more polarizable. Long, flat molecules also attract more strongly than round ones, because more of their surface touches.",
        table(
          "Halogens: only dispersion forces",
          ["Molecule", "Electrons", "Boiling point (°C)"],
          [
            ["F₂", "18", "−188"],
            ["Cl₂", "34", "−34"],
            ["Br₂", "70", "59"],
            ["I₂", "106", "184"],
          ],
        ),
        [
          "Dispersion is not always the weakest",
          "In a large molecule, dispersion forces can add up to more than any other attraction. That is why nonpolar I₂ is a solid at room temperature, and polar HCl is a gas.",
        ],
      ],
      "More electrons and more contact mean stronger dispersion forces.",
    ),
    section(
      "dipoles",
      "Polar molecules and ions add more.",
      [
        table(
          "Attractions between particles",
          ["Force", "Between", "Example"],
          [
            ["London dispersion", "Any two particles", "CH₄ and CH₄"],
            ["Dipole-induced dipole", "A polar and a nonpolar molecule", "H₂O and O₂"],
            ["Dipole-dipole", "Two polar molecules", "HCl and HCl"],
            [
              "Hydrogen bonding",
              "H bonded to N, O, or F, and an N, O, or F atom on another molecule",
              "H₂O and NH₃",
            ],
            ["Ion-dipole", "An ion and a polar molecule", "Na⁺ and H₂O"],
          ],
        ),
        "In a dipole-dipole attraction, the partly negative end of one molecule lines up with the partly positive end of the next. An ion has a full charge, so ion-dipole attractions are stronger than dipole-dipole ones.",
        "A hydrogen bond is an especially strong dipole attraction. The hydrogen atom must be bonded to N, O, or F. These atoms are small and pull electrons strongly, so the hydrogen is left with a large partial positive charge.",
        sort(
          "Can the pure substance form hydrogen bonds?",
          "Look for a hydrogen atom that is bonded directly to N, O, or F.",
          ["Yes", "No"],
          [
            ["CH₃OH", 0, "It has an O–H bond."],
            ["CH₃F", 1, "The hydrogen atoms are bonded to carbon and not to fluorine."],
            ["NH₃", 0, "It has N–H bonds."],
            ["H₂S", 1, "Sulfur is not N, O, or F."],
            [
              "CH₃OCH₃",
              1,
              "It has an oxygen atom, but every hydrogen is bonded to carbon.",
            ],
          ],
        ),
        [
          "A hydrogen bond is not the O–H bond",
          "The O–H bond is a covalent bond inside the molecule. The hydrogen bond is an attraction to a different molecule, or to another part of a very large one.",
        ],
      ],
      "Hydrogen bonding needs H on N, O, or F.",
    ),
    section(
      "comparing",
      "Compare two substances.",
      [
        order(
          "A plan for comparing",
          "Put the steps in order.",
          [
            "List every type of force in each substance",
            "Compare the number of electrons, to see which has stronger dispersion forces",
            "If the electron counts are close, look for extra forces such as dipole-dipole or hydrogen bonding",
            "Conclude which substance has the stronger forces overall",
          ],
          "Always include dispersion forces, because every substance has them.",
        ),
        "Compare ethane (C₂H₆, 18 electrons) with methanol (CH₃OH, 18 electrons). Their dispersion forces are similar. Methanol also has dipole-dipole attractions and hydrogen bonding, so it has stronger forces overall. Methanol boils at 65°C and ethane at −89°C.",
        "The same attractions act inside very large molecules. The two strands of DNA are held together by hydrogen bonds, and a protein folds as its parts attract each other.",
      ],
      "Same size: compare types of force. Different sizes: dispersion may decide.",
    ),
  ],
  terms: {
    "Intermolecular force": "An attraction between separate molecules.",
    "London dispersion force":
      "An attraction between temporary dipoles, found in all substances.",
    Polarizability: "How easily an electron cloud can be distorted.",
    "Dipole-dipole force":
      "An attraction between the opposite partial charges of two polar molecules.",
    "Hydrogen bond":
      "A strong attraction between an H bonded to N, O, or F and an N, O, or F atom elsewhere.",
    "Ion-dipole force": "An attraction between an ion and a polar molecule.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Name the forces in both substances",
      body: "“Water has hydrogen bonding” is only half of a comparison. Say what the other substance has, say which is stronger, and link that to the property in the question.",
      transferQuestion: "Why does Br₂ boil at a higher temperature than Cl₂?",
      feedback:
        "Both have only dispersion forces. Br₂ has more electrons, so it is more polarizable and its dispersion forces are stronger. More energy is needed to separate its molecules.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3", "albert-imf"],
});
