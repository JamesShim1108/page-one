import { graph, lesson as build, section, sort, table, well } from "../../../kit.js";

export const lesson = build("2.2", {
  summary: "What a potential energy curve says about the length and strength of a bond.",
  minutes: 11,
  learningGoals: [
    "2.2.A Represent the relationship between potential energy and distance between atoms, based on factors that influence the interaction strength.",
  ],
  bigIdea:
    "Two atoms settle at the distance where their potential energy is lowest. The distance is the bond length, and the depth is the bond energy.",
  context:
    "Topic 2.1 described how electrons are shared. This topic gives numbers for how long and how strong a bond is.",
  sections: [
    section(
      "the-curve",
      "Read the curve from right to left.",
      [
        graph(
          "Potential energy of two hydrogen atoms",
          "A curve that is near 0 at large distances, falls to a minimum of −436 kilojoules per mole at 74 picometers, and rises steeply at shorter distances.",
          [0, 350],
          [-500, 400],
          {
            axisLabels: { x: "pm", y: "kJ/mol" },
            ticks: { x: 50, y: 100 },
            functions: [{ expr: well(436, 74, 0.0195) }],
            points: [{ at: [74, -436], label: "(74, −436)", position: "e" }],
          },
        ),
        table(
          "Three parts of the curve",
          ["Distance", "What happens"],
          [
            [
              "Far apart",
              "The atoms hardly affect each other, so the potential energy is close to 0.",
            ],
            [
              "At the minimum",
              "Attraction and repulsion balance. This distance is the bond length.",
            ],
            [
              "Too close",
              "The nuclei repel each other strongly, and the energy rises steeply.",
            ],
          ],
        ),
        "For H₂ the bond length is 74 pm. The bond energy is the energy needed to separate the atoms completely, from −436 up to 0, so it is 436 kJ/mol.",
        [
          "Bond energy is positive",
          "The potential energy at the minimum is negative, −436 kJ/mol. Breaking the bond takes energy, so the bond energy is +436 kJ/mol. It is the depth of the well and not the height of the steep part.",
        ],
      ],
      "The lowest point gives the bond length across and the bond energy down.",
    ),
    section(
      "covalent-bonds",
      "Atomic size and bond order set the length.",
      [
        "Larger atoms form longer bonds, because their nuclei cannot get as close. That is why H–I is longer than H–Cl.",
        "Bond order is the number of shared pairs. A higher bond order means a shorter and stronger bond, because more electrons attract the two nuclei.",
        table(
          "Bonds between carbon atoms",
          ["Bond", "Bond order", "Length (pm)", "Energy (kJ/mol)"],
          [
            ["C–C", "1", "154", "347"],
            ["C=C", "2", "134", "614"],
            ["C≡C", "3", "120", "839"],
          ],
        ),
        graph(
          "Change the bond order between two nitrogen atoms",
          "A potential energy curve. A slider changes the bond order from 1 to 3. As it increases, the minimum moves left and gets deeper.",
          [60, 300],
          [-1000, 300],
          {
            axisLabels: { x: "pm", y: "kJ/mol" },
            ticks: { x: 40, y: 200 },
            sliders: [
              { name: "n", label: "Bond order", min: 1, max: 3, step: 1, value: 1 },
            ],
            functions: [
              { expr: "(391*n - 231)*((1 - exp(-0.022*(x - 163 + 18*n)))^2 - 1)" },
            ],
          },
        ),
        "The slider uses simplified values. The pattern is what matters: a higher order gives a shorter bond and a deeper well.",
      ],
      "Higher bond order: shorter and stronger. Larger atoms: longer, and usually weaker.",
    ),
    section(
      "ionic-attraction",
      "For ions, use Coulomb’s law.",
      [
        "The attraction between a cation and an anion grows with the size of their charges and shrinks as the distance between their centers grows. Compare charges first, and then compare the sizes of the ions.",
        sort(
          "Which attraction is stronger?",
          "Choose the pair of ions with the stronger attraction.",
          ["The first pair", "The second pair"],
          [
            [
              "Mg²⁺ and O²⁻, or Na⁺ and F⁻",
              0,
              "The charges are 2+ and 2−, compared with 1+ and 1−.",
            ],
            [
              "K⁺ and Br⁻, or Na⁺ and Cl⁻",
              1,
              "The charges are equal, and the ions in NaCl are smaller.",
            ],
            [
              "Li⁺ and F⁻, or Cs⁺ and I⁻",
              0,
              "The charges are equal, and Li⁺ and F⁻ are much smaller.",
            ],
            [
              "Na⁺ and Cl⁻, or Ca²⁺ and Cl⁻",
              1,
              "Ca²⁺ has twice the charge of Na⁺ and about the same size.",
            ],
          ],
        ),
      ],
      "Greater charge or smaller ions: stronger attraction. Check charge first.",
    ),
  ],
  terms: {
    "Bond length": "The distance between two nuclei at the lowest potential energy.",
    "Bond energy":
      "The energy needed to break a bond, equal to the depth of the potential energy well.",
    "Bond order": "The number of electron pairs shared between two atoms.",
    "Internuclear distance": "The distance between the centers of two atoms.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Sketch a second curve",
      body: "A question may give the curve for one bond and ask you to add another. Decide whether the minimum moves left or right (length) and up or down (energy). For Br₂ compared with Cl₂, bromine atoms are larger and the bond is weaker, so the minimum is farther right and not as deep.",
      transferQuestion:
        "A bond has its minimum at (127, −431). What are the bond length and the bond energy, in pm and kJ/mol?",
      feedback: "The bond length is 127 pm, and the bond energy is 431 kJ/mol.",
    },
  ],
  sourceIds: ["fiveable-2", "albert-2", "princeton"],
});
