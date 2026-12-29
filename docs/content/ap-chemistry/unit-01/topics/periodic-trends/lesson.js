import { graph, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("1.7", {
  summary:
    "Why size, ionization energy, and electronegativity change across the periodic table, explained with Coulomb’s law.",
  minutes: 13,
  learningGoals: [
    "1.7.A Explain the relationship between trends in atomic properties of elements and electronic structure and periodicity.",
  ],
  bigIdea:
    "The trends are not separate facts. Each one is Coulomb’s law with different numbers for charge and distance.",
  context:
    "You know what attracts electrons and what weakens the attraction. Now you will use it to predict properties you have not looked up.",
  sections: [
    section(
      "two-questions",
      "Two questions explain every trend.",
      [
        "Across a period, protons are added, but electrons go into the same shell. Shielding by core electrons stays about the same, so the effective nuclear charge increases and pulls the valence electrons harder.",
        "Down a group, a new shell is added each time. The valence electrons are farther from the nucleus and more shielded, so the attraction is weaker, even though there are more protons.",
        table(
          "The two reasons",
          ["Direction", "What changes", "Attraction to valence electrons"],
          [
            ["Across a period, left to right", "More protons, same shell", "Stronger"],
            ["Down a group", "More shells, more shielding", "Weaker"],
          ],
        ),
      ],
      "Across: more protons, same shell, stronger pull. Down: more shells, weaker pull.",
    ),
    section(
      "atomic-size",
      "Atoms and ions change size.",
      [
        "A stronger pull draws electrons in. So atomic radius decreases across a period and increases down a group.",
        "A cation is smaller than its atom. It has lost electrons, often a whole shell, so the ones that are left are held closer. An anion is larger than its atom. It has gained electrons, which repel each other, with no extra protons to hold them.",
        "For ions with the same number of electrons, the one with more protons is smaller: O²⁻ is larger than F⁻, then Na⁺, then Mg²⁺.",
        sort(
          "Which is larger?",
          "Decide with charge and distance in mind.",
          ["The first", "The second"],
          [
            [
              "Na or Cl",
              0,
              "They are in the same period. Cl has more protons pulling on the same shell.",
            ],
            ["F or Br", 1, "Br has two more shells."],
            ["K or K⁺", 0, "K⁺ has lost its whole outer shell."],
            [
              "S or S²⁻",
              1,
              "The extra electrons repel each other, and there are no new protons.",
            ],
            ["O²⁻ or Mg²⁺", 0, "Both have 10 electrons, and Mg²⁺ has more protons."],
          ],
        ),
      ],
      "Stronger attraction means smaller. Cations shrink, and anions grow.",
    ),
    section(
      "ionization-energy",
      "Ionization energy shows how tightly electrons are held.",
      [
        "First ionization energy is the energy needed to remove one electron from a neutral gaseous atom. It generally increases across a period and decreases down a group.",
        graph(
          "First ionization energies of elements 3 to 11",
          "A line graph that rises from lithium, dips at boron and at oxygen, peaks at neon, and drops sharply at sodium.",
          [2, 12],
          [0, 2.4],
          {
            ticks: {
              x: ["Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na"].map(
                (label, index) => ({
                  at: index + 3,
                  label,
                }),
              ),
              y: 0.4,
            },
            axisLabels: { x: "", y: "MJ/mol" },
            segments: [
              [3, 0.52],
              [4, 0.9],
              [5, 0.8],
              [6, 1.09],
              [7, 1.4],
              [8, 1.31],
              [9, 1.68],
              [10, 2.08],
              [11, 0.5],
            ]
              .map((point, index, all) =>
                index ? { from: all[index - 1], to: point } : null,
              )
              .filter(Boolean),
            points: [
              [3, 0.52],
              [4, 0.9],
              [5, 0.8],
              [6, 1.09],
              [7, 1.4],
              [8, 1.31],
              [9, 1.68],
              [10, 2.08],
              [11, 0.5],
            ].map((at) => ({ at })),
            interactive: false,
          },
        ),
        "The graph has two small dips. Boron’s outermost electron is in 2p, which is higher in energy than beryllium’s 2s. Oxygen has two electrons paired in one 2p orbital, and their repulsion makes one easier to remove.",
        "Removing a second and third electron takes more and more energy, because the same protons are pulling on fewer electrons. There is a huge jump when you reach the core. For magnesium the values are 738, 1,451, and 7,733 kJ/mol. The jump after the second electron shows that magnesium has 2 valence electrons.",
      ],
      "A big jump between ionization energies marks the step from valence electrons to core electrons.",
    ),
    section(
      "electronegativity",
      "Electronegativity and electron affinity follow the same logic.",
      [
        "Electronegativity is how strongly an atom attracts shared electrons in a bond. It increases across a period and decreases down a group, so fluorine is the highest.",
        "Electron affinity is the energy change when an atom gains an electron. Atoms with a high effective nuclear charge and room in their valence shell, such as the halogens, release the most energy.",
        [
          "Trends are not reasons",
          "“Fluorine is up and to the right” will not earn credit. Write: “fluorine has a high effective nuclear charge and only two shells, so its nucleus strongly attracts shared electrons.”",
        ],
      ],
      "Name the charge, the distance or shielding, and the result for the attraction.",
    ),
  ],
  terms: {
    "Atomic radius": "A measure of the size of an atom.",
    "Ionization energy":
      "The energy needed to remove an electron from an atom or ion in the gas phase.",
    Electronegativity: "The ability of an atom to attract shared electrons in a bond.",
    "Electron affinity": "The energy change when a neutral atom gains an electron.",
    Periodicity:
      "The repeating pattern of properties caused by repeating patterns of valence electrons.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Electronegativity predicts bonds",
      body: "In Unit 2, the difference in electronegativity between two atoms helps you decide whether a bond is ionic, polar covalent, or nonpolar covalent.",
      transferQuestion:
        "An element has ionization energies of 578, 1,817, 2,745, and 11,577 kJ/mol. Which group is it in?",
      feedback:
        "The big jump comes after the third electron, so it has 3 valence electrons and is in group 13. It is aluminum.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
