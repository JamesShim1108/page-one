import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("1.5", {
  summary:
    "Where electrons are in an atom, how to write that down, and how Coulomb’s law explains how tightly they are held.",
  minutes: 12,
  learningGoals: [
    "1.5.A Represent the ground-state electron configuration of an atom of an element or its ions using the Aufbau principle.",
  ],
  bigIdea:
    "Opposite charges attract. Almost everything in this unit follows from two questions: how much positive charge pulls on an electron, and how far away is it?",
  context:
    "The first four topics treated atoms as tiny masses. Now you look inside. The next three topics all use what you learn here.",
  sections: [
    section(
      "coulombs-law",
      "Coulomb’s law runs the atom.",
      [
        "An atom has a tiny nucleus of protons and neutrons, surrounded by electrons. The protons attract the electrons.",
        "Coulomb’s law says that the force between two charges is proportional to q₁q₂/r². The force grows when the charges are larger and falls quickly when the distance is larger.",
        table(
          "What the law means for an electron",
          ["If", "The attraction is", "So the electron is"],
          [
            ["The nucleus has more protons", "Stronger", "Harder to remove"],
            ["The electron is farther away", "Weaker", "Easier to remove"],
            [
              "Inner electrons are in the way",
              "Weaker, because they shield the nucleus",
              "Easier to remove",
            ],
          ],
        ),
        "Inner electrons repel outer ones and cancel part of the pull of the nucleus. This is shielding. The net charge that an outer electron feels is the effective nuclear charge.",
      ],
      "More protons pull harder. Distance and shielding weaken the pull.",
    ),
    section(
      "shells-and-subshells",
      "Electrons fill shells and subshells.",
      [
        "Electrons are found in shells, numbered 1, 2, 3, and so on outward. Shells are divided into subshells named s, p, d, and f, which hold up to 2, 6, 10, and 14 electrons.",
        "The Aufbau principle says that in the ground state, electrons fill the lowest-energy subshells first.",
        order(
          "Filling order",
          "Put the first seven subshells in the order that they fill.",
          ["1s", "2s", "2p", "3s", "3p", "4s", "3d"],
          "The surprise is that 4s fills before 3d. You can read this order across the rows of the periodic table.",
        ),
        "Sulfur has 16 electrons: 1s² 2s² 2p⁶ 3s² 3p⁴. The superscripts add to 16. A shorter way uses the noble gas before it: [Ne] 3s² 3p⁴.",
        "The electrons in the outermost shell are valence electrons. The rest are core electrons. Sulfur has 6 valence electrons and 10 core electrons.",
      ],
      "Fill from the lowest energy up, and check that the superscripts add to the number of electrons.",
    ),
    section(
      "ions",
      "Ions gain or lose outer electrons.",
      [
        "For an anion, add electrons. S²⁻ has 18 electrons: [Ne] 3s² 3p⁶, the same as argon.",
        "For a cation, remove electrons from the outermost shell first. For transition metals that means removing 4s electrons before 3d electrons. Fe is [Ar] 4s² 3d⁶, and Fe²⁺ is [Ar] 3d⁶.",
        "Particles with the same number of electrons are isoelectronic. O²⁻, F⁻, Ne, Na⁺, and Mg²⁺ all have 10 electrons.",
        sort(
          "How many valence electrons?",
          "Read the outermost shell.",
          ["1", "2", "6", "7"],
          [
            ["[Ne] 3s² 3p⁵", 3, "The third shell has 2 + 5 = 7."],
            ["[Ar] 4s²", 1, "The fourth shell has 2."],
            ["1s² 2s² 2p⁴", 2, "The second shell has 2 + 4 = 6."],
            ["[Kr] 5s¹", 0, "The fifth shell has 1."],
            ["[Ne] 3s² 3p⁴", 2, "The third shell has 2 + 4 = 6."],
          ],
        ),
        [
          "Exam scope",
          "You do not have to assign quantum numbers to electrons, and configurations that break the usual filling order, such as copper’s, are not assessed.",
        ],
      ],
      "Remove electrons from the highest shell first, so 4s goes before 3d.",
    ),
  ],
  terms: {
    "Coulomb’s law":
      "The force between two charges is proportional to the product of the charges and inversely proportional to the square of the distance.",
    Shielding:
      "The reduction in the pull of the nucleus on outer electrons caused by inner electrons.",
    "Effective nuclear charge":
      "The net positive charge that an electron feels after shielding.",
    "Aufbau principle":
      "In the ground state, electrons fill the lowest-energy subshells first.",
    "Valence electrons": "Electrons in the outermost shell.",
    "Core electrons": "Electrons in the inner shells.",
    Isoelectronic: "Having the same number of electrons.",
  },
  connections: [
    {
      type: "Looking ahead",
      title: "Evidence for shells",
      body: "How do we know that electrons are arranged this way? Topic 1.6 shows the experiment, photoelectron spectroscopy, in which each subshell appears as its own peak.",
      transferQuestion:
        "Write the configuration of Ca²⁺. Which noble gas has the same one?",
      feedback:
        "Ca is [Ar] 4s². Removing the two 4s electrons leaves [Ar], the same as argon.",
    },
  ],
  sourceIds: ["fiveable", "albert", "princeton"],
});
